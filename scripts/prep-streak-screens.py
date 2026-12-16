"""Screens for HV-Streak (the Streak video), from the team's two Android recordings (WhatsApp videos, 2026-12-15 11.30.54):
Rec A 0:41 (576 × 1296: Home at 2,053 → 4,053, the streak celebration, the streak page, Home with a 4-day streak) and
Rec B 0:06 (1080 × 2520: Home at night, 0 steps, streak 0).

usage: python3 -I scripts/prep-streak-screens.py recordings/streak-A.mp4 recordings/streak-B.mp4 work/HV-Streak

Numbers are changed to match the script (the team asked: "change the numbers in layout according to script"); every
change is listed below and flagged in the storyboard. Every frame: the recorder's floating tab on the right edge is
inpainted (OpenCV Telea) and the Android navigation bar is cut off. The status bar is replaced by the renderer.
  02 Home, 4-day streak (Rec A 0:37.0) · the morning segment 1,397 → 3,397 so the three parts add up to 4,053
     (the recording's later frames show 1,397, which doesn't add up; its 0:12.5 frame shows 3,397)
  05 streak page: flame 4, Fri–Mon ticked, "Hit 4K steps daily…", Level 3 → Level 4 (Rec A 0:33.6)
  06 Home at 3,999 (from 02): 4,053 → 3,999, morning 3,397 → 3,343, the ring's flame greyed (not reached)
  06b the same, the next morning: the streak chip 4 → 0 (the reset)
  07 Home at night (Rec B 0:03.2): 0 → 3,800 steps, ring filled to 95 %, the three parts 2,450 / 1,050 / 300 with their
     bars, the streak chip 0 → 4 · the email address blurred
"""
import subprocess
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

rec_a, rec_b, out = sys.argv[1], sys.argv[2], sys.argv[3]
BOLD = "/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf"
SEMI = BOLD  # Poppins SemiBold isn't installed; the app's small numbers are bold too


def grab(rec, t, name):
    raw = f"{out}/raw-{name}.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", rec, "-frames:v", "1", raw], check=True)
    return cv2.imread(raw)


def untab(im, x0, y0, y1):
    m = np.zeros(im.shape[:2], np.uint8)
    cv2.rectangle(m, (x0, y0), (im.shape[1] - 1, y1), 255, -1)
    return cv2.inpaint(im, m, 9, cv2.INPAINT_TELEA)


def ink_box(im, box, thr=110):
    """bbox (x0, y0, x1, y1) of the dark text inside box, and its colour"""
    x0, y0, x1, y1 = box
    g = cv2.cvtColor(im[y0:y1, x0:x1], cv2.COLOR_BGR2GRAY)
    ys, xs = np.where(g < thr)
    bb = (x0 + xs.min(), y0 + ys.min(), x0 + xs.max() + 1, y0 + ys.max() + 1)
    sel = im[y0:y1, x0:x1][g < thr - 40]
    col = tuple(int(v) for v in np.median(sel, axis=0)[::-1]) if len(sel) else (30, 40, 60)
    return bb, col


def retext(im, box, text, font=BOLD, bg=None, thr=110, pad=3, digit_h=None):
    """Replace the number inside `box` with `text`, same digit height, centred on the old one, same baseline."""
    (bx0, by0, bx1, by1), col = ink_box(im, box, thr)
    # digit height without the comma's tail: rows where the ink spans a good part of the number
    g = cv2.cvtColor(im[by0:by1, bx0:bx1], cv2.COLOR_BGR2GRAY) < thr
    cnt = g.sum(axis=1)
    rows = np.where(cnt > 0.12 * cnt.max())[0]
    h_old = digit_h or (rows[-1] - rows[0] + 1)
    if bg is None:
        ring = np.concatenate([im[by0 - pad - 1, bx0:bx1], im[by1 + pad, bx0:bx1]])
        bg = tuple(int(v) for v in np.median(ring, axis=0))
    cv2.rectangle(im, (bx0 - pad, by0 - pad), (bx1 + pad, by1 + pad + 3), bg, -1)
    pil = Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB))
    d = ImageDraw.Draw(pil)
    size = 10
    while True:  # fit by the height of a digit
        f = ImageFont.truetype(font, size)
        t = d.textbbox((0, 0), "0", font=f)
        if t[3] - t[1] >= h_old:
            break
        size += 1
    t0 = d.textbbox((0, 0), "0", font=f)
    tb = d.textbbox((0, 0), text, font=f)
    cx = (bx0 + bx1) / 2
    d.text((cx - (tb[2] - tb[0]) / 2 - tb[0], by0 - t0[1]), text, font=f, fill=col)
    return cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)


def save(im, name, nav, blur=()):
    path = f"{out}/{name}.png"
    cv2.imwrite(path, im[:nav])
    if blur:
        subprocess.run(["python3", "scripts/redact.py", path, path, *blur], check=True)
    print("wrote", path)


# ── Rec A ──────────────────────────────────────────────────────────────────────────────────────────────────────────
NAV_A = 1225
home = untab(grab(rec_a, 37.0, "02"), 563, 122, 292)
home = retext(home, (60, 760, 190, 790), "3,397", font=SEMI, thr=120)  # morning segment, so 3,397 + 656 + 0 = 4,053
save(home, "02", NAV_A)

page = untab(grab(rec_a, 33.6, "05"), 563, 122, 292)
save(page, "05", NAV_A)

# 06 · 3,999: number, morning segment, the ring's flame greyed (grey flame taken from Rec A 0:07.2, Home at 2,053)
low = home.copy()
low = retext(low, (190, 385, 390, 460), "3,999")
low = retext(low, (60, 760, 190, 790), "3,343", font=SEMI, thr=120)
grey = grab(rec_a, 7.25, "grey")
fy, fx = 402, 140  # the flame sits at 9 o'clock on the ring
low[fy:fy + 50, fx:fx + 52] = grey[fy:fy + 50, fx:fx + 52]
save(low, "06", NAV_A)
reset = retext(low.copy(), (82, 88, 108, 120), "0", thr=120)  # the streak chip (top left)
save(reset, "06b", NAV_A)

# ── Rec B (night) ──────────────────────────────────────────────────────────────────────────────────────────────────
NAV_B = 2376
night = untab(grab(rec_b, 3.2, "07"), 1056, 480, 850)
cv2.imwrite(f"{out}/raw-07-clean.png", night)

# the ring: a mint arc (Rec A's colour and thickness) from 12 o'clock, 95 % round, painted only on the light track and
# the white card (Torty, the grey flame at 9 o'clock and the K marker at 12 stay on top)
CX, CY, R, TH = 540, 866, 234, 20
MINT = (202, 231, 141)  # BGR, sampled from Rec A's ring
layer = np.zeros_like(night)
cv2.ellipse(layer, (CX, CY), (R, R), 0, -90, -90 + 342, MINT, TH, cv2.LINE_AA)
alpha = cv2.ellipse(np.zeros(night.shape[:2], np.uint8), (CX, CY), (R, R), 0, -90, -90 + 342, 255, TH, cv2.LINE_AA)
hsv = cv2.cvtColor(night, cv2.COLOR_BGR2HSV)
paintable = (hsv[:, :, 1] < 18) & (hsv[:, :, 2] > 232)  # light grey track / white card only
paintable[CY - 140:CY - 40, CX - 270:CX - 170] = False  # the grey flame
paintable[CY - 290:CY - 210, CX - 40:CX + 40] = False  # the K marker
a = (alpha.astype(np.float32) / 255 * paintable)[..., None]
night = (night * (1 - a) + layer * a).astype(np.uint8)

night = retext(night, (480, 720, 600, 830), "3,800")
night = retext(night, (160, 168, 200, 212), "4", thr=100)  # the streak chip
GREEN = (105, 150, 12)  # BGR, Rec A's segment bars
for (x0, x1), steps, frac in [((156, 319), "2,450", 1.0), ((458, 621), "1,050", 0.52), ((760, 923), "300", 0.15)]:
    night = retext(night, (x0, 1420, x1, 1460), steps, thr=120)
    bar = np.zeros(night.shape[:2], np.uint8)
    xe = int(x0 + frac * (x1 - x0))
    cv2.rectangle(bar, (x0 + 9, 1477), (xe - 9, 1493), 255, -1)
    cv2.circle(bar, (x0 + 9, 1485), 8, 255, -1, cv2.LINE_AA)
    cv2.circle(bar, (xe - 9, 1485), 8, 255, -1, cv2.LINE_AA)
    m = (bar.astype(np.float32) / 255)[..., None]
    night = (night * (1 - m) + np.array(GREEN, np.float32) * m).astype(np.uint8)
    mid = (x0 + x1) // 2
    if xe > mid + 2:  # the white divider the app draws at the middle of a filled bar
        night[1477:1494, mid - 1:mid + 2] = 255
save(night, "07", NAV_B, ["80,1760,520,56"])  # the email address
