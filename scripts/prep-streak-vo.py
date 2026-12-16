"""HV-Streak + HV-StreakRitual: split the team's one Tara take (both videos' lines, 103.4 s, −28.1 LUFS) into slide clips,
level them, and write phrase-based word timings so `atWord` lands near the spoken word. Same method as
prep-zero-steps-vo.py.

usage: python3 -I scripts/prep-streak-vo.py work/HV-Streak/vo-full-tara-s0.mp3
then:  tsx scripts/help-video-vo.ts HV-Streak; tsx scripts/help-video-vo.ts HV-StreakRitual   (measure durations)
then re-run this script with --marks-only

The take has 44 stretches between pauses (silencedetect −35 dB, 0.2 s). Phrase starts come from a Whisper transcript
(sherpa-onnx base.en) of every stretch; all 17 lines matched the script. The first 21 stretches are Video 1's 9 slides,
the other 23 are Video 2's 8 slides.
"""
import json, os, re, subprocess, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
VIDEOS = [
    ("HV-Streak", [
        ["At Koshiqa", "our purpose", "A better routine is", "And at the heart", "of every", "is consistency"],
        ["For your", "We call", "your streak"],
        ["There are"],
        ["One.", "Complete"],
        ["The number"],
        ["Two.", "Make sure", "Even if", "your streak"],
        ["Three.", "Check"],
        ["Your smartwatch"],
        ["The number"],
    ]),
    ("HV-StreakRitual", [
        ["One of", "my favourite", "People"],
        ["And if", "sometimes", "So they"],
        ["I especially", "They're keeping"],
        ["And we", "fun keeping", "Our product"],
        ["So every", "Torty asks", "fresh"],
        ["And at", "They come"],
        ["And that's", "A T-shirt", "a bottle", "a medal"],
        ["Little", "one step", "at a time"],
    ]),
]
GAIN_DB = 12.0  # one fixed gain + limiter (as Videos 2–7); the take is −28.1 LUFS

full = sys.argv[1]
marks_only = "--marks-only" in sys.argv
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", full, "-af", "silencedetect=noise=-35dB:d=0.2", "-f", "null", "-"], capture_output=True, text=True).stderr
S = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", log)]
E = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", log)]
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", full], capture_output=True, text=True).stdout)
gaps = list(zip(S, E))
speech = [((gaps[i - 1][1] if i else 0.0), (gaps[i][0] if i < len(gaps) else dur)) for i in range(len(gaps) + 1)]
speech = [x for x in speech if x[1] - x[0] > 0.08]
need = sum(len(p) for _, ph in VIDEOS for p in ph)
assert len(speech) == need, f"expected {need} stretches, found {len(speech)}"

p = os.path.join(ROOT, "src", "videos", "vo-durations.json")
allv = json.load(open(p))
k = 0
for vid, phrases in VIDEOS:
    spec = json.load(open(os.path.join(ROOT, "work", vid, "qa.json")))
    lines = [s["vo"] for s in spec["slides"] if s.get("vo")]
    out = os.path.join(ROOT, "public", "vo", vid); os.makedirs(out, exist_ok=True)
    marks = []
    for n, (vo, starts) in enumerate(zip(lines, phrases)):
        sp = speech[k:k + len(starts)]; k += len(starts)
        nxt = speech[k][0] - 0.02 if k < len(speech) else dur  # never run into the next stretch
        a, b = max(0.0, sp[0][0] - 0.04), min(dur, sp[-1][1] + 0.10, nxt)
        if not marks_only:
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-to", f"{b:.3f}", "-i", full, "-af", f"volume={GAIN_DB}dB,alimiter=limit=0.89:level=false",
                            "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le", os.path.join(out, f"{n + 1:02d}.wav")], check=True)
        idx = [vo.index(s) for s in starts]
        assert idx == sorted(idx), f"{vid} slide {n + 1}: phrase starts out of order {idx}"
        m = []
        for j, ci in enumerate(idx):
            cj = idx[j + 1] if j + 1 < len(idx) else len(vo)
            t0, t1 = sp[j][0] - a, sp[j][1] - a
            for w in re.finditer(r"\S+", vo[ci:cj]):
                m.append([ci + w.start(), round(t0 + (t1 - t0) * w.start() / max(1, cj - ci), 3)])
        marks.append(m)
        print(f"{vid} {n + 1:02d}  {a:6.2f}–{b:6.2f}  {len(starts)} phrases  {vo[:50]}")
    if vid in allv and allv[vid].get("files") and all(allv[vid]["files"]):
        allv[vid]["marks"] = marks
        print("marks written for", vid)
json.dump(allv, open(p, "w"), indent=1); open(p, "a").write("\n")
