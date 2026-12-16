// Step Capping · Explainer: "Why can I only see 15,000 in the contest?"
// Script: from the team (2026-12-17), voiceover kept word for word, split per slide (one missing space after a comma
// fixed; "So we added a daily cap." joined to the C3 slide). Storyboard: storyboards/HV-StepCapping.html (the team:
// "judge yourself and make it", 2026-12-17: built as planned, no day card in the intro, day 15 read as today).
// Screens: Android recording 2026-12-16 16.53.48 (WhatsApp copy), prepped by scripts/prep-step-capping-screens.py.
//   01 Home, Wed 16, 18,078 (image px, 576 × 1350, avatar → neutral placeholder)
//   The calendar's header is dark → coded mockup `cap-calendar` (src/screens/step-capping-screens.tsx, screen space).
// Voice: Tara, stability 0 (src/data/voices.json), one take for the whole script.
import type { HelpVideoSpec } from "./types";

const shot = (n: string, extra: object = {}) => ({ image: `screens/HV-StepCapping/${n}.png`, w: 576, h: 1350, ...extra });
// day 15 on the mockup (screen space), = capCell(15) in src/screens/step-capping-screens.tsx (specs stay pure data)
const DAY15 = { x: 236, y: 626, w: 88, h: 96, r: 12 };

export const STEP_CAPPING: HelpVideoSpec = {
  id: "HV-StepCapping",
  type: "explainer",
  question: "Why can I only see 15,000 steps in the contest?",
  lang: "en",
  slides: [
    // 0 · Intro: the headline follows the voice (the member's question → the name → the lead-in). No day card: the
    // intro card only lifts a day up (with confetti), and a capped day goes down; the real gold 15,000 comes on slide 8.
    { code: "F1", pose: "confused", title: "18,000 steps today?", accent: "18,000",
      intro: { steps: [
        { title: "18,000 steps today?", accent: "18,000", pose: "confused" },
        { title: "Why only 15,000?", accent: "15,000?", pose: "worried", atWord: "Why" },
        { title: "That's step capping", accent: "step capping", pose: "smile", atWord: "step capping" },
        { title: "Here's why", accent: "why", pose: "thinking", atWord: "tell you" },
      ] },
      vo: "“I did 18,000 steps today. Why can I only see 15,000 in the contest?” That’s step capping. Let me tell you why we do that." },

    // 1 · Why we cap: the first contest's 50,000-step day
    { code: "C1", title: "Our first contest", peek: { expr: "surprised", side: "right" },
      number: { value: 50000, unit: "steps", label: "to top the leaderboard", atWord: "one lady" },
      vo: "On the very first day of our first contest at Koshiqa, one lady did 50,000 steps just to get to the top of the leaderboard. Fifty thousand. On day one." },
    { code: "E12", peek: { expr: "worried", side: "left" },
      motion: { title: "Day one", accent: "one", items: ["Blisters on her feet", "A lesson for us too"] },
      vo: "She ended up with blisters on her feet but we learnt the lesson too." },
    { code: "E7", peek: { expr: "thinking", side: "right" },
      motion: { line1: "Is this what we", line2: "want people to do?", icon: "question" },
      vo: "I remember thinking, is this what we want people to do?" },
    // a habit, not a race: uneven humps (some days high, some low)
    { code: "E14", peek: { expr: "happy", side: "left" },
      motion: { title: "A habit to keep up", accent: "habit", line: "", filled: 7, heights: [0.9, 1.15, 0.7, 1.0, 1.25, 0.6, 0.95] },
      vo: "We wanted people to build a habit they could keep up." },
    { code: "C3", title: "Race each other?", accent: "Race", peek: { expr: "determined", side: "right" },
      compare: { left: { title: "A race", result: "50,000 on day one", atWord: "race each" }, right: { title: "A daily cap", result: "A habit to keep", atWord: "daily cap" } },
      vo: "And we realised, right there on the first day, that the contest was making people feel like they had to race each other. So we added a daily cap." },

    // 2 · How it works: the rule, then the two screens (full count on Home, capped count in the contest)
    { code: "C1", title: "60-day challenge", peek: { expr: "thinking", side: "left" },
      number: { value: 15000, unit: "steps", label: "max per day", atWord: "maximum" },
      vo: "In our 60-day consistency challenge, on any given day, a maximum of 15,000 steps goes towards that total." },
    { code: "S2", title: "Your step record", accent: "record", peek: { expr: "happy", side: "right" },
      screen: shot("01"),
      anno: { kind: "ring", target: { x: 288, y: 401, w: 216, h: 76, r: 38 }, atWord: "personal" },
      vo: "So if you did 18,000 today, you’ll still see all 18,000 in your personal step record in the app." },
    // zoom, then circle: day 15 (today) is the gold 15,000. Day 15 sits right of centre, so Torty peeks left.
    { code: "S2", title: "15,000 in the contest", accent: "15,000", peek: { expr: "smile", side: "left" }, minSec: 4.5,
      screen: { comp: "cap-calendar" },
      zoom: { x: DAY15.x, y: DAY15.y, scale: 1.6, atWord: "contest" },
      anno: { kind: "ring", target: DAY15, atWord: "15,000" },
      vo: "In the contest, you’ll see 15,000." },

    // 3 · Close
    { code: "E7", peek: { expr: "smile", side: "right" },
      motion: { line1: "Show up again", line2: "do what feels right", icon: "refresh" },
      vo: "And then tomorrow, you get to show up again and do what feels right for you." },
    { code: "F2", pose: "wink", title: "Consistency beats intensity?", accent: "Consistency",
      vo: "Did we take the right call? Do you also feel consistency beats intensity?" },
  ],
};
