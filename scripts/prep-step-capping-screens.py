"""HV-StepCapping: pick and redact the storyboard screens from the Android recording.

Recording (WhatsApp copy, 560 × 1312 → frames 576 × 1350): WhatsApp_Video_2026-12-16_at_16.53.48.mp4, 19.5 s, silent.
  0:00–0:06  Home, Wed 16: 18,078 steps (the personal step record)
  0:08–0:13  Madhya Pradesh Medal Contest, Day 15/60
  0:13–0:19  60 Days Consistency Calendar: day 15 is gold, 15,000 (the capped day); 16–20 not yet
Frames come from `scripts/recording-frames.py work/HV-StepCapping/rec.mp4 work/HV-StepCapping`.

  01  Home, 18,078 (f_001, 0:03.5): the member's avatar becomes a neutral placeholder (as in HV-ZeroSteps).
  02  Calendar, days 1–20 (f_004, 0:17.2): storyboard only. Its top is dark (black header), so in the video it's
      the light coded mockup `cap-calendar` (src/screens/step-capping-screens.tsx). Torty's greeting names the
      member ("Hey, Atul Pal"): blurred here.
  03  Contest page, Day 15/60 (f_002, 0:10.1): spare, not in the storyboard.

usage: python3 scripts/prep-step-capping-screens.py
"""
import os
import subprocess
import sys

from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = os.path.join(ROOT, "work", "HV-StepCapping")
FR = os.path.join(W, "frames", "f_%03d.png")
PUB = os.path.join(ROOT, "public", "screens", "HV-StepCapping")


def placeholder(path, cx=47.5, cy=101.5, r=23.5):
    """grey circle with a person icon over the member's avatar (top left of Koshiqa home), 4× supersampled"""
    im = Image.open(path).convert("RGB")
    S, pad = 4, 3
    box = (int(cx - r - pad), int(cy - r - pad), int(cx + r + pad), int(cy + r + pad))
    patch = im.crop(box).resize(((box[2] - box[0]) * S, (box[3] - box[1]) * S), Image.LANCZOS)
    d = ImageDraw.Draw(patch)
    c, R = ((cx - box[0]) * S, (cy - box[1]) * S), r * S
    d.ellipse((c[0] - R, c[1] - R, c[0] + R, c[1] + R), fill=(214, 219, 224))
    d.ellipse((c[0] - R * .32, c[1] - R * .58, c[0] + R * .32, c[1] - R * .02), fill=(150, 158, 168))
    d.pieslice((c[0] - R * .62, c[1] + R * .05, c[0] + R * .62, c[1] + R * 1.2), 180, 360, fill=(150, 158, 168))
    im.paste(patch.resize((box[2] - box[0], box[3] - box[1]), Image.LANCZOS), box[:2])
    im.save(path)


os.makedirs(PUB, exist_ok=True)

# 01 · Home 18,078: placeholder avatar (storyboard + video)
for dst in (os.path.join(W, "01.png"), os.path.join(PUB, "01.png")):
    subprocess.run(["cp", FR % 1, dst], check=True)
    placeholder(dst)
    print(dst)

# 02 · Calendar (storyboard only): blur the greeting that names the member
subprocess.run([sys.executable, os.path.join(ROOT, "scripts", "redact.py"), FR % 4, os.path.join(W, "02.png"),
                "230,188,334,102"], check=True)

# 03 · Contest page (spare)
subprocess.run(["cp", FR % 2, os.path.join(W, "03.png")], check=True)
