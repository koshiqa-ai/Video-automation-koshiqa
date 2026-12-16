// Streak · Video 2 · Explainer: "A bedtime ritual" (why streaks matter: the ritual, levelling up, the Torty Store)
// Script: the team's Streak script (2026-12-17), second half, word for word ("One of my favourite things…" → "…one
// step at a time."), except the stray ",." after "a medal hanger on your wall". Video 1 is HV-Streak (src/videos/streak.ts).
// Judgment calls (team: "judge yourself and make it", 2026-12-17): the first-person lines are read by Tara as written;
// "check Koshiqa streak" kept as written; the level-up slide stays on the streak page's level bar (no recording of the
// fresh-commitment prompt); line icons for the T-shirt, bottle and medal hanger until photos arrive.
// Screen: the streak page from Rec A (0:33.6), image px 576 × 1225 (scripts/prep-streak-screens.py).
// Voice: Tara, stability 0, the same take as Video 1.
import type { HelpVideoSpec } from "./types";

export const STREAK_RITUAL: HelpVideoSpec = {
  id: "HV-StreakRitual",
  type: "explainer",
  question: "Why do people check their streak at bedtime?",
  lang: "en",
  slides: [
    // 0 · Hook: the community's bedtime ritual
    { code: "F1", pose: "smile", title: "A bedtime ritual", accent: "bedtime",
      intro: { steps: [
        { title: "A bedtime ritual", accent: "bedtime", pose: "smile" },
        { title: "Check before you sleep", accent: "sleep", pose: "wink", atWord: "bed" },
      ] },
      vo: "One of my favourite things I've heard from our community is that this has become a bedtime ritual. People get into bed, and make sure that they check Koshiqa streak before they sleep." },

    // 1 · A few steps short → back up
    { code: "C2", title: "Right back up", accent: "up", peek: { expr: "excited", side: "right" },
      items: [
        { text: "100 short", icon: "steps", atWord: "100" },
        { text: "200 short", icon: "steps", atWord: "200" },
        { text: "500 short", icon: "steps", atWord: "500" },
      ],
      vo: "And if by chance, they see that they're still 100, 200, sometimes 500 steps short. So they get right back up to finish those steps." },
    { code: "E7", peek: { expr: "smile", side: "left" },
      motion: { line1: "No contest on,", line2: "a promise to themselves", box: [1, 3], icon: "heart" },
      vo: "I especially love hearing that this happens when there's no contest on. They're keeping a promise to themselves." },

    // 2 · Have fun with it
    { code: "E4", peek: { expr: "determined", side: "right" },
      motion: { first: "Have fun keeping it", next: "Love the process" },
      vo: "And we want you to have fun keeping that promise. Our product team wants you to fall in love with the process of building a habit." },
    // the streak page's level bar. No peek: "Keep it going" spans the bottom
    { code: "S2", title: "Level up", accent: "up",
      screen: { image: "screens/HV-StreakRitual/05.png", w: 576, h: 1225 }, zoom: { x: 300, y: 180, scale: 1.4, atWord: "level" },
      anno: { kind: "ring", target: { x: 512, y: 142, w: 132, h: 82, r: 30 }, atWord: "commitment" },
      vo: "So every time you level up, Torty asks you to make a fresh commitment to yourself." },

    // 3 · The Torty Store
    { code: "C1", title: "Torty Store goodies", peek: { expr: "excited", side: "left" },
      number: { value: 60, unit: "days", label: "then into your medal kit" },
      vo: "And at certain milestones, you unlock goodies from the Torty Store. They come in your medal kit when you finish your 60-day contest." },
    { code: "C2", title: "Torty in your life", accent: "life", peek: { expr: "happy", side: "right" },
      items: [
        { text: "T-shirt", icon: "tshirt", atWord: "T-shirt" },
        { text: "Bottle", icon: "bottle", atWord: "bottle" },
        { text: "Medal hanger", icon: "medal", atWord: "medal" },
      ],
      vo: "And that's how Torty starts finding a place in your life. A T-shirt in your wardrobe, a bottle on your desk, a medal hanger on your wall." },

    // 4 · Close
    { code: "F2", pose: "happy", minSec: 3.6, title: "One step at a time", accent: "step",
      vo: "Little reminders of a habit you've built, one step at a time." },
  ],
};
