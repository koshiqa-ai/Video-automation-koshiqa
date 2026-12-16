"""Screens for HV-ReferralContest (Referral Script 2, "User's Story"), from the team's two Android recordings
(WhatsApp videos, 2026-12-15): Rec A 2:16 (Home → Explore → Invite Friends → referral page) and Rec B 0:18
(Profile → settings → Account Settings → Your Referrals).

usage: python3 -I scripts/prep-referral-contest-screens.py work/HV-Referral/recA.mp4 work/HV-Referral/recB.mp4 work/HV-ReferralContest [recC]
recC (optional, default work/HV-ReferralContest/recC.mp4): the team's third recording (WhatsApp video 2026-12-15 10:03,
0:31), the newer build with the redesigned referral page.

Every frame: the screen recorder's floating tab (a rounded outline half off the right edge) and its small circle are
inpainted (OpenCV Telea); the Android navigation bar (from y 1237) is cut off. The status bar (with the red recorder
pill) is replaced by the renderer.
  03 referral page top ("Hey, your referral journey begins!"), Rec A 0:31.9 · referral code blurred
  04 Home, Explore Koshiqa with View More, Rec A 0:13.6 · "Love letters for Torty" member photos blurred; the sliver of
     the card above (bottom edge of "View Details") under the sticky header filled with the card's white
  05 Explore page with Invite Friends, Rec A 0:25.1
  06 Profile, Rec B 0:08.5 · name, gender and age blurred
  07 Account Settings with Your Referrals, Rec B 0:13.4
  08 referral page with the code + WhatsApp mid-screen = HV-Referral's 05 (Rec A 0:38.1, cleaned by prep-referral-screens.py);
     the OLD page design, kept only until the new page's share section is recorded
  09 the NEW referral page (Rec C 0:17.4, welcome message fully typed): "Referral rewards just got upgraded", 3/70
     Referrals, the "1 Crore Indians" banner with Torty. The recorder's thin tab (right edge, y 132-284) is inpainted; cut
     at y 1220, above the "Voices of Koshiqa" photo's top edge. Also copied to work/HV-Referral/05n.png for Video 1.
"""
import shutil
import subprocess
import sys

import cv2
import numpy as np

rec_a, rec_b, out = sys.argv[1], sys.argv[2], sys.argv[3]
rec_c = sys.argv[4] if len(sys.argv) > 4 else f"{out}/recC.mp4"
NAV = 1237


def grab(rec, t, name):
    raw = f"{out}/raw-{name}.png"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", rec, "-frames:v", "1", raw], check=True)
    return cv2.imread(raw)


def tab_mask(im, extra=()):
    """The recorder's tab: rows of the right-edge strip that differ from the page next to it (below the status bar)."""
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(int)
    h, w = g.shape
    diff = np.abs(g[:, 540:560] - np.median(g[:, 515:530], axis=1, keepdims=True)).max(axis=1)
    ys = [y for y in np.where(diff > 10)[0] if 150 < y < 600]
    m = np.zeros((h, w), np.uint8)
    if ys:
        cv2.rectangle(m, (536, max(150, ys[0] - 10)), (w - 1, min(620, ys[-1] + 10)), 255, -1)
    for (x, y, r) in extra:
        cv2.circle(m, (x, y), r, 255, -1)
    return m


def save(im, name, blur=()):
    path = f"{out}/{name}.png"
    cv2.imwrite(path, im[:NAV])
    if blur:
        subprocess.run(["python3", "scripts/redact.py", path, path, *blur], check=True)
    print("wrote", path)


# 03 · referral page top (same cleaning as HV-Referral's first pick)
im = grab(rec_a, 31.88, "03")
m = np.zeros(im.shape[:2], np.uint8)
cv2.rectangle(m, (536, 245), (559, 450), 255, -1)
save(cv2.inpaint(im, m, 9, cv2.INPAINT_TELEA), "03", ["122,1148,222,64"])

# 04 · Home → Explore Koshiqa → View More
im = grab(rec_a, 13.62, "04")
im = cv2.inpaint(im, tab_mask(im), 9, cv2.INPAINT_TELEA)
# the recorder's small circle sat on the View More tile's bottom-right corner: rebuild the corner from the tile's
# top-right corner (flipped), then clear what's left of the circle between the tile and its label
im[683:720, 478:522] = im[618:655, 478:522][::-1]  # mirror axis y 668.5 (edges at 621-622 and 715-716)
zone = im[719:732, 488:530]
light = cv2.cvtColor(zone, cv2.COLOR_BGR2GRAY) > 165
zone[light] = im[760, 470]
# the circle's bluish lower arc beside "More": clear blue-tinted pixels (the label text is neutral grey)
arc = im[719:752, 498:540].astype(int)
blue = (arc[:, :, 0] - arc[:, :, 2]) > 8
im[719:752, 498:540][blue] = im[760, 470]
im[124:150, 40:520] = im[152:153, 40:520]  # sliver of the card above, under the sticky header
save(im, "04", ["36,955,414,190", "466,955,94,190"])
# the blur box runs under the round "Habit" button in the tab bar: put the button back from the unblurred frame,
# taking only the button itself (its dark disc and the icon inside), so the photo seen around it stays blurred
done = cv2.imread(f"{out}/04.png")
orig = im[:NAV]
g = cv2.cvtColor(orig, cv2.COLOR_BGR2GRAY)
yy, xx = np.mgrid[:NAV, :orig.shape[1]]
r = np.hypot(xx - 285, yy - 1143)
keep = ((r < 37.5) & (g < 75)) | (r < 27)
done[keep] = orig[keep]
cv2.imwrite(f"{out}/04.png", done)

# 05 · Explore page → Invite Friends
im = grab(rec_a, 25.12, "05")
save(cv2.inpaint(im, tab_mask(im), 9, cv2.INPAINT_TELEA), "05")

# 06 · Profile → settings
im = grab(rec_b, 8.5, "06")
im = cv2.inpaint(im, tab_mask(im, [(513, 207, 17)]), 9, cv2.INPAINT_TELEA)
save(im, "06", ["210,186,200,58", "210,246,330,36"])

# 07 · Account Settings → Your Referrals
im = grab(rec_b, 13.38, "07")
save(cv2.inpaint(im, tab_mask(im), 9, cv2.INPAINT_TELEA), "07")

# 08 · referral page, code + WhatsApp mid-screen (HV-Referral's 05)
shutil.copy("work/HV-Referral/05.png", f"{out}/08.png")
print("wrote", f"{out}/08.png")

# 09 · the new referral page (Rec C), also Video 1's "Invite your circle" screen
im = grab(rec_c, 17.4, "09")
w = im.shape[1]
m = np.zeros(im.shape[:2], np.uint8)
cv2.rectangle(m, (w - 13, 124), (w - 1, 292), 255, -1)
im = cv2.inpaint(im, m, 7, cv2.INPAINT_TELEA)[:1220]
cv2.imwrite(f"{out}/09.png", im)
shutil.copy(f"{out}/09.png", "work/HV-Referral/05n.png")
print("wrote", f"{out}/09.png", "and work/HV-Referral/05n.png", im.shape[1], "x", im.shape[0])
