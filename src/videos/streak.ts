// Streak · Video 1 · Explainer: "What's your streak?" (the three things to remember)
// Script: the team's Streak script (2026-12-17), first half, word for word ("At Koshiqa…" → "…counts toward your
// streak."). The second half is HV-StreakRitual (src/videos/streak-ritual.ts): the whole script runs ~2:05, over the
// 75 s explainer limit, so it was split where the story starts. Team: "judge yourself and make it" (2026-12-17).
// Screens: the team's two Android recordings (WhatsApp videos 2026-12-15 11.30.54), prepped by
// scripts/prep-streak-screens.py, numbers changed to the script's (team's ask): 06 Home at 3,999 (flame grey) → 06b the
// streak chip 0; 07 the night Home at 3,800 (200 short); 02's morning part 1,397 → 3,397 so the parts add up.
// Image px: Rec A screens 576 × 1225, Rec B (07) 1080 × 2376.
// Voice: Tara, stability 0 (src/data/voices.json), one take for the whole script (both videos).
import type { HelpVideoSpec } from "./types";

const shot = (n: string, extra: object = {}) => ({ image: `screens/HV-Streak/${n}.png`, w: 576, h: 1225, ...extra });
const CHIP = { x: 107, y: 103, w: 92, h: 48, r: 24 }; // the streak chip (flame + days), top left of Home

export const STREAK: HelpVideoSpec = {
  id: "HV-Streak",
  type: "explainer",
  question: "What's your streak?",
  lang: "en",
  slides: [
    // 0 · Hook: the headline follows the three sentences
    { code: "F1", pose: "smile", title: "A better routine", accent: "routine",
      intro: { steps: [
        { title: "A better routine", accent: "routine", pose: "smile" },
        { title: "Built by habits", accent: "habits", pose: "determined", atWord: "built" },
        { title: "At its heart: consistency", accent: "consistency", pose: "excited", atWord: "heart" },
      ] },
      vo: "At Koshiqa, our purpose is to help you build a better routine. A better routine is built by habits. And at the heart of every habit is consistency." },

    // 1 · The number: name first, then zoom into the streak chip and ring it
    { code: "S2", title: "Your streak", accent: "streak", titleFirst: true, peek: { expr: "smile", side: "right" },
      screen: shot("02"), zoom: { x: 150, y: 200, scale: 1.5, atWord: "number" },
      anno: { kind: "ring", target: CHIP, atWord: "streak" },
      vo: "For your daily steps, we give that consistency a number. We call it your streak." },

    // 2 · Three things to remember
    { code: "P1", title: "Three things", minSec: 3.6, peek: { expr: "thinking", side: "left" },
      items: [{ text: "4,000 a day" }, { text: "Not 3,999" }, { text: "Check before bed" }],
      vo: "There are just three things to remember." },

    // 3 · One: 4,000 a day
    { code: "C1", title: "One · every day", peek: { expr: "determined", side: "right" },
      number: { value: 4000, unit: "steps", label: "minimum, to keep it going" },
      vo: "One. Complete a minimum of 4,000 steps a day to keep your streak going." },
    // the streak page: zoom into the week row, ring the four ticked days. No peek: "Keep it going" spans the bottom
    { code: "S2", title: "Days in a row", accent: "row",
      screen: shot("05"), zoom: { x: 200, y: 790, scale: 1.4, atWord: "days" },
      anno: { kind: "ring", target: { x: 178, y: 810, w: 300, h: 80, r: 40 }, atWord: "row" },
      vo: "The number you see is how many days in a row you've hit that goal." },

    // 4 · Two: 3,999 is not enough → the chip drops to 0
    { code: "S2", title: "3,999? Back to zero", accent: "zero", peek: { expr: "worried", side: "left" },
      screen: shot("06", { then: { image: "screens/HV-Streak/06b.png", atWord: "resets" } }),
      anno: { kind: "ring", target: CHIP, atWord: "zero" },
      vo: "Two. Make sure you hit 4,000. Even if you finish the day at 3,999 steps, your streak resets to zero." },

    // 5 · Three: check before bed (the app's night Home, 200 short)
    { code: "S2", title: "Check before bed", accent: "bed", peek: { expr: "smile", side: "right" },
      screen: { image: "screens/HV-Streak/07.png", w: 1080, h: 2376 }, zoom: { x: 540, y: 820, scale: 1.4, atWord: "count" },
      vo: "Three. Check your step count in Koshiqa before you go to sleep." },
    { code: "C2", title: "Slightly different totals", accent: "different", peek: { expr: "thinking", side: "left" },
      items: [
        { text: "Smartwatch", icon: "watch", atWord: "smartwatch" },
        { text: "Google Fit", icon: "phone", atWord: "Google" },
        { text: "Apple Health", icon: "heart", atWord: "Apple" },
      ],
      vo: "Your smartwatch, Google Fit, and Apple Health can show slightly different totals." },

    // 6 · The key message, and the close
    { code: "E7", minSec: 4, peek: { expr: "happy", side: "right" },
      motion: { line1: "Koshiqa's number", line2: "counts toward your streak", icon: "flame" },
      vo: "The number you see in Koshiqa is the one that counts toward your streak." },
  ],
};
