"""Screens for HV-Referral (Script 1, mission video), from the team's referral recording (WhatsApp video, 2026-12-15, 2:16).
usage: python3 -I scripts/prep-referral-screens.py work/HV-Referral/recA.mp4 work/HV-Referral
05.png: the referral page top ("Hey, your referral journey begins!", friend gets 500 / you get 1,000, code + WhatsApp), at 0:31.9.
Cleaning: the screen recorder's floating tab (a rounded outline half off the right edge, y 245-450) and its soft shadow are
inpainted (OpenCV Telea); the Android navigation bar (dark, from y 1237) is cut off. The status bar is replaced by the renderer."""
import subprocess, sys
import cv2
import numpy as np

rec, out = sys.argv[1], sys.argv[2]
raw = f"{out}/raw05.png"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "31.9", "-i", rec, "-frames:v", "1", raw], check=True)
im = cv2.imread(raw)
h, w = im.shape[:2]
mask = np.zeros((h, w), np.uint8)
cv2.rectangle(mask, (536, 245), (559, 450), 255, -1)
cv2.imwrite(f"{out}/05.png", cv2.inpaint(im, mask, 9, cv2.INPAINT_TELEA)[:1237])
print("wrote", f"{out}/05.png")
