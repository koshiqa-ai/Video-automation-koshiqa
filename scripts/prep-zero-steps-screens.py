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
    ("09", B % 13, []),                         # Allow Fit physical activity
]

for name, src, boxes in SHOTS:
    dst = os.path.join(W, f"{name}.png")
    if boxes:
        subprocess.run([sys.executable, os.path.join(ROOT, "scripts", "redact.py"), src, dst, *boxes], check=True)
    else:
        subprocess.run(["cp", src, dst], check=True)
        print(dst, "copied")
