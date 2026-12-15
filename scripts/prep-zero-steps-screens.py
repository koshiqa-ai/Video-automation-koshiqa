"""HV-ZeroSteps: pick and redact the storyboard screens from the two Android recordings.

Recordings (WhatsApp copies, 560 × 1312 → frames 576 × 1350):
  recA = WhatsApp_Video_2026-12-15_at_09.39.37.mp4  (Koshiqa: setup, home, Account Settings → Google Fit Account)
  recB = WhatsApp_Video_2026-12-15_at_09.39.44.mp4  (Google Fit: Play Store, setup, permissions, home)
Frames come from `scripts/recording-frames.py recordings/zero-steps-{A,B}.mp4 work/HV-ZeroSteps/rec{A,B}`.

usage: python3 scripts/prep-zero-steps-screens.py
"""
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = os.path.join(ROOT, "work", "HV-ZeroSteps")
A = os.path.join(W, "recA", "frames", "f_%03d.png")
B = os.path.join(W, "recB", "frames", "f_%03d.png")

AVATAR_TL = "16,70,66,66"   # Koshiqa home: member avatar, top left
AVATAR_TR = "478,62,84,84"  # Google Fit / Play Store: account initial, top right
# In the video, avatars are replaced by neutral placeholders instead of a blur (a blur reads as a smudge):
# Koshiqa: grey circle with a person icon; Google Fit: green "Y" like the account-chooser mockup ("Your Name").
PLACEHOLDER = {"tl": ((47.5, 101.5), 23.5), "tr": ((526, 105), 26)}

# out name, source frame, blur boxes (x,y,w,h in image px)
SHOTS = [
    ("01", A % 1, [AVATAR_TL]),                 # Koshiqa home at 0 steps
    ("02", B % 15, [AVATAR_TR]),                # Google Fit home: 1,040 steps
    ("03", A % 12, ["20,1030,420,64"]),         # Google Fit Account sheet: email
    ("04", A % 13, ["56,420,470,520"]),         # Choose an account (all accounts)
    ("05", A % 3, []),                          # Allow koshiqa physical activity
    ("06", A % 8, [AVATAR_TL]),                 # Koshiqa home: 1,040 steps
    ("07", B % 6, [AVATAR_TR]),                 # Play Store: Uninstall / Open
    ("08", B % 4, [AVATAR_TR]),                 # Play Store: Install
    ("09", os.path.join(W, "recB", "allow-fit-23.5s.png"), []),  # Allow Fit physical activity (0:23.5, before the
                                                # recorder's touch circle lands on "Allow" in frame 13 at 0:24.1)
]

from PIL import Image, ImageDraw, ImageFont

CLEAN_ALLOW = os.path.join(W, "recB", "allow-fit-23.5s.png")


def placeholder(path, which):
    """draw a neutral avatar over the member's own, 4× supersampled"""
    (cx, cy), r = PLACEHOLDER[which]
    im = Image.open(path).convert("RGB")
    S = 4
    pad = 3 if which == "tl" else 12
    box = (int(cx - r - pad), int(cy - r - pad), int(cx + r + pad), int(cy + r + pad))
    patch = im.crop(box).resize(((box[2] - box[0]) * S, (box[3] - box[1]) * S), Image.LANCZOS)
    d = ImageDraw.Draw(patch)
    c = ((cx - box[0]) * S, (cy - box[1]) * S)
    R = r * S
    if which == "tl":
        d.ellipse((c[0] - R, c[1] - R, c[0] + R, c[1] + R), fill=(214, 219, 224))
        d.ellipse((c[0] - R * .32, c[1] - R * .58, c[0] + R * .32, c[1] - R * .02), fill=(150, 158, 168))
        d.pieslice((c[0] - R * .62, c[1] + R * .05, c[0] + R * .62, c[1] + R * 1.2), 180, 360, fill=(150, 158, 168))
    else:
        # paint out Google's coloured ring too: its top touches the row the renderer stretches into the status bar
        W8 = R + 9 * S
        d.ellipse((c[0] - W8, c[1] - W8, c[0] + W8, c[1] + W8), fill=(253, 253, 253))
        d.ellipse((c[0] - R, c[1] - R, c[0] + R, c[1] + R), fill=(46, 125, 50))
        try:
            f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", int(R * 1.1))
        except OSError:
            f = ImageFont.load_default()
        d.text(c, "Y", fill="white", font=f, anchor="mm")
    im.paste(patch.resize((box[2] - box[0], box[3] - box[1]), Image.LANCZOS), box[:2])
    im.save(path)


# storyboard screens (work/) → video screens (public/screens/HV-ZeroSteps/NN.png, numbered by storyboard beat)
TO_PUBLIC = {"01": ["01"], "02": ["02"], "03": ["03", "04"], "05": ["06"], "06": ["07"], "09": ["10"]}
AVATARS = {"01": "tl", "02": "tr", "06": "tl"}

if not os.path.exists(CLEAN_ALLOW):
    subprocess.run(["ffmpeg", "-v", "error", "-ss", "23.5", "-i", os.path.join(ROOT, "recordings", "zero-steps-B.mp4"),
                    "-frames:v", "1", "-vf", "scale=576:1350", CLEAN_ALLOW], check=True)

for name, src, boxes in SHOTS:
    dst = os.path.join(W, f"{name}.png")
    if boxes:
        subprocess.run([sys.executable, os.path.join(ROOT, "scripts", "redact.py"), src, dst, *boxes], check=True)
    else:
        subprocess.run(["cp", src, dst], check=True)
        print(dst, "copied")

# video copies: placeholders instead of blurred avatars (04, 07, 08 are coded mockups in the video)
PUB = os.path.join(ROOT, "public", "screens", "HV-ZeroSteps")
for name, outs in TO_PUBLIC.items():
    for o in outs:
        dst = os.path.join(PUB, f"{o}.png")
        # avatar-only screens start from the raw frame: the placeholder covers the avatar, so no blur square is left
        src = dict((n, sr) for n, sr, _ in SHOTS)[name] if name in AVATARS else os.path.join(W, f"{name}.png")
        subprocess.run(["cp", src, dst], check=True)
        if name in AVATARS:
            placeholder(dst, AVATARS[name])
        print(dst)

# Allow Fit (video 10.png): the recorder's faint touch circle from the earlier tap, bottom right of the pop-up
im = Image.open(os.path.join(PUB, "10.png")).convert("RGB")
bg = im.getpixel((462, 1226))
ImageDraw.Draw(im).ellipse((498 - 18, 1226 - 18, 498 + 18, 1226 + 18), fill=bg)
im.save(os.path.join(PUB, "10.png"))
print("10.png: touch circle painted out")
