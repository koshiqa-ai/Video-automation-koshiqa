"""Screens for HV-Referral (Script 1, mission video), from the team's referral recording (WhatsApp video, 2026-12-15, 2:16).
usage: python3 -I scripts/prep-referral-screens.py work/HV-Referral/recA.mp4 work/HV-Referral
05.png: the referral page, settled at 0:38.1: friend gets 500 / you get 1,000, the code + WhatsApp mid-screen, the
welcome banner, "Voices of Koshiqa" (only trees visible, no face). Picked over the page top (0:31.9), where the code and
WhatsApp sit at the very bottom, under Torty and cut by the phone frame.
Cleaning: the screen recorder's floating tab (a rounded outline half off the right edge, y 259-460) and its small circle
(y 775-802) are inpainted (OpenCV Telea), shadow included; the Android navigation bar (from y 1237) is cut off; the
recording account's referral code is blurred (team, 2026-12-16). The status bar is replaced by the renderer."""
import subprocess, sys
import cv2
import numpy as np

rec, out = sys.argv[1], sys.argv[2]
raw = f"{out}/raw05.png"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "38.1", "-i", rec, "-frames:v", "1", raw], check=True)
im = cv2.imread(raw)
h, w = im.shape[:2]
mask = np.zeros((h, w), np.uint8)
cv2.rectangle(mask, (536, 250), (559, 468), 255, -1)
cv2.rectangle(mask, (526, 766), (559, 811), 255, -1)
clean = cv2.inpaint(im, mask, 9, cv2.INPAINT_TELEA)[:1237]
# the next "Voices of Koshiqa" card peeks in at the bottom-right edge (x 504-534, from y 1170): inpaint it (and its
# shadow) from the page background around it
m2 = np.zeros(clean.shape[:2], np.uint8)
cv2.rectangle(m2, (505, 1160), (548, 1236), 255, -1)
clean = cv2.inpaint(clean, m2, 15, cv2.INPAINT_TELEA)
cv2.imwrite(f"{out}/05.png", clean)
# the recording account's own referral code (j4xlqu84) is blurred (team, 2026-12-16)
subprocess.run(["python3", "scripts/redact.py", f"{out}/05.png", f"{out}/05.png", "120,680,226,70"], check=True)
print("wrote", f"{out}/05.png")
