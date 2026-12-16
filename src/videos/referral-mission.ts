// Referral · Video 1 · Explainer (mission): "Let's take this to 1 crore"
// Script: Referral Script 1 "Mission Centric" from the team's doc (2026-12-16), kept word for word except "2L" → "2 lakh"
// and the reward lines joined into sentences; "In the end" is a direction (the F2 card), not spoken.
// Storyboard: storyboards/HV-Referral.html. Team answers (2026-12-16): the script's reward numbers are right (10 / 20 / 50;
// the app's milestone screen gets updated; 2026-12-17: the old rules, as scripted, even though the app's "Referral logic
// revised" screen lists them as Old); Torch Bearer left out; community photos go in the C2 circles when they
// arrive (line icons until then); the referral code is blurred.
// Screen: the NEW referral page ("1 Crore Indians" banner) from the team's third recording (WhatsApp video
// 2026-12-15 10:03, 0:17.4), prepped by scripts/prep-referral-contest-screens.py (team, 2026-12-17: use the new page).
// The old page (0:38.1, code + WhatsApp, scripts/prep-referral-screens.py) was used until then.
// Voice: Tara, stability 0 (src/data/voices.json), one take for the whole script.
import type { HelpVideoSpec } from "./types";

export const REFERRAL_MISSION: HelpVideoSpec = {
  id: "HV-Referral",
  type: "explainer",
  question: "Let's take this to 1 crore",
  lang: "en",
  slides: [
    // 0 · Hook: the headline follows the three "If you've..." lines, then the promise
    { code: "F1", pose: "excited", title: "Stepped with Koshiqa?", accent: "Koshiqa?",
      intro: {
        steps: [
          { title: "Stepped with Koshiqa?", accent: "Koshiqa?" },
          { title: "Earned your medal?", accent: "medal?", pose: "happy", atWord: "earned" },
          { title: "Planted a tree?", accent: "tree?", pose: "smile", atWord: "planted" },
          { title: "More than an app", accent: "More", pose: "wink", atWord: "know" },
        ],
      },
      vo: "If you've stepped with Koshiqa... If you've earned your medal... If you've planted a tree with us... You already know: this is more than just an app." },

    // 1 · The mission: the key message large, the climb so far, the next stop
    { code: "E7", peek: { expr: "determined", side: "left" },
      motion: { line1: "A movement for", line2: "a Fit & Green India", box: [1, 4], icon: "steps" },
      vo: "It's a movement for a Fit India and a Green India." },
    { code: "E4", peek: { expr: "excited", side: "right" },
      motion: { first: "Under 200, 2 years ago", next: "2 lakh today" },
      vo: "What started with less than 200 participants, 2 years ago, has turned into a community of 2 lakh participants already." },
    { code: "C1", title: "Next stop", peek: { expr: "determined", side: "left" },
      number: { value: 1, unit: "crore", label: "Indians" },
      vo: "And now, it's time to spread it even further. Let's take this to 1 crore Indians." },

    // 2 · Invite your circle: the NEW referral page (team, 2026-12-17), name first. Its share section (code + WhatsApp)
    // isn't in any recording yet, so there's no ring; the "1 Crore Indians" banner follows the 1-crore slide.
    { code: "S2", title: "Invite your circle", accent: "circle", titleFirst: true, peek: { expr: "smile", side: "left" },
      screen: { image: "screens/HV-Referral/05n.png", w: 576, h: 1220 },
      vo: "If you love being part of this journey, invite your friends, family, and colleagues to join you." },
    { code: "E6", peek: { expr: "happy", side: "right" },
      motion: { title: "Together, let's build", items: ["Healthier habits", "Stronger streaks", "Greener cities"] },
      vo: "Let's build healthier habits, stronger streaks, and greener cities, together." },

    // 3 · A small thank you: the lead-in, the Koins, the three milestone rewards
    { code: "E7", peek: { expr: "wink", side: "left" },
      motion: { line1: "Oh, and yes:", line2: "a small thank you", box: [2, 3], icon: "gift" },
      vo: "Oh, and yes, we've got a small thank you for you too." },
    { code: "C1", title: "Thank you", peek: { expr: "excited", side: "right" },
      number: { value: 1000, unit: "Koins", label: "every successful referral" },
      vo: "1,000 Koins for every successful referral." },
    // labels are the referral counts (tier names are voiced; "Influencer · 10" wrapped badly in the 320 px label)
    // community photos replace the icons when they arrive (items[].image, shown inside the circle)
    { code: "C2", title: "Milestone rewards", accent: "rewards", peek: { expr: "happy", side: "left" },
      items: [
        { text: "10 referrals", icon: "tshirt", atWord: "T-shirt" },
        { text: "20 referrals", icon: "backpack", atWord: "Decathlon" },
        { text: "50 referrals", icon: "watch", atWord: "Noise" },
      ],
      vo: "A cute Torty T-shirt for every Influencer with 10 referrals. A Decathlon bag for every Change Maker with 20 referrals. And a Noise smartwatch for every Legacy Builder with 50 referrals." },

    // 4 · The real reward
    { code: "E7", peek: { expr: "smile", side: "right" },
      motion: { line1: "The real reward?", line2: "your circle, fitter", box: [2, 2], icon: "heart" },
      vo: "But honestly? The real reward is seeing your circle getting fitter." },
    { code: "E4", peek: { expr: "determined", side: "left" },
      motion: { first: "One person at a time", next: "India steps stronger" },
      vo: "And knowing you played a part in making India step stronger, one person at a time." },

    // 5 · Close
    { code: "F2", pose: "happy", minSec: 3.6, title: "India's\u00a010,000 step\u00a0app", accent: "10,000",
      vo: "Koshiqa. India's 10,000 step app." },
  ],
};
