// Zero Steps · Walkthrough: "Stuck at zero steps?" (troubleshooting, two branches)
// Script: from the team, voiceover kept word for word and split across slides, except (team, 2026-12-16):
//   "Below your step graph, you would be getting your email id" → "In Account Settings, under Google Fit Account,
//   you'll see your email id" (today's Android home shows no email under the graph); "set it once" → "set it up once";
//   "P.S:" → "One more thing:"; "1." dropped and "?" added on the Google Fit question; the P.S. bracket is its own sentence.
// Screens: Android recordings 2026-12-15 (WhatsApp copies): 09.39.37 = Koshiqa (home at 0, setup, Account Settings →
// Google Fit Account), 09.39.44 = Google Fit (Play Store, setup, home). The account chooser and both Play Store screens
// had dark tops → coded mockups (src/screens/zero-steps-screens.tsx).
// Screenshot coordinates are image px (576 × 1350); mockup coordinates are screen space (390 × 844).
import type { HelpVideoSpec } from "./types";

// mockup tap points (screen space), from src/screens/zero-steps-screens.tsx: CHOOSER_FIRST, PLAY_UNINSTALL, PLAY_INSTALL
const CHOOSER_FIRST = { x: 195, y: 299 };
const PLAY_UNINSTALL = { x: 103, y: 366 };
const PLAY_INSTALL = { x: 195, y: 366 };
const shot = (n: string, extra: object = {}) => ({ image: `screens/HV-ZeroSteps/${n}.png`, w: 576, h: 1350, ...extra });

export const ZERO_STEPS: HelpVideoSpec = {
  id: "HV-ZeroSteps",
  type: "walkthrough",
  question: "Why is Koshiqa stuck at zero steps?",
  lang: "en",
  slides: [
    // Hook: the headline follows the voice
    { code: "F1", pose: "worried", title: "Stuck at zero steps?", accent: "zero steps?",
      intro: { steps: [
        { title: "Stuck at zero steps?", accent: "zero steps?", pose: "worried" },
        { title: "Fixed in 1 minute", accent: "1 minute", pose: "determined", atWord: "Let me help" },
      ] },
      vo: "Hello Hello, Heard you are stuck at zero steps. Let me help you solve it in the next 1 minute." },

    // Break it down
    { code: "S2", title: "Break it down", accent: "down", peek: { expr: "thinking", side: "right" },
      screen: shot("01"), anno: { kind: "ring", target: { x: 283, y: 455, w: 170, h: 116, r: 58 }, atWord: "problem" },
      vo: "First, let's break down the problem:" },
    { code: "S2", title: "Steps in Google Fit?", accent: "Google Fit?", peek: { expr: "thinking", side: "left" },
      screen: shot("02"), anno: { kind: "ring", target: { x: 288, y: 348, w: 200, h: 54, r: 27 }, atWord: "steps" } /* 1,040 only, not the Heart Points 0 above */,
      vo: "Are you getting steps in your Google Fit?" },

    // If yes: check Koshiqa
    { code: "S2", title: "Yes? Check your email", accent: "Yes?", // no peek: the ring on the email runs into his corner (QA)
      screen: shot("03"), // no zoom: the email is blurred
      anno: { kind: "ring", target: { x: 222, y: 1061, w: 420, h: 66, r: 18 }, atWord: "matching" },
      vo: "If yes, then it is very simple. In Account Settings, under Google Fit Account, you'll see your email id - please see if this is matching with your Google Fit email Id." },
    { code: "S2", title: "Tap Change", accent: "Change", // no peek: the button spans both bottom corners
      screen: shot("03", { taps: [{ x: 288, y: 1191, atWord: "change" }] }),
      vo: "If not, just click on change" },
    { code: "S2", title: "Pick the right one", accent: "right", peek: { expr: "smile", side: "right" },
      screen: { comp: "account-chooser", taps: [{ x: CHOOSER_FIRST.x, y: CHOOSER_FIRST.y, atWord: "select" }] },
      vo: "and select the right email id." },
    { code: "P1", title: "Email matches?", peek: { expr: "determined", side: "right" },
      items: [
        { text: "Uninstall Koshiqa", atWord: "uninstall" },
        { text: "Install it again", atWord: "install it" },
        { text: "Set it up once", atWord: "set it up" },
      ],
      vo: "If the email id is also matching, then please uninstall Koshiqa app, install it again and then set it up once" },
    { code: "S2", title: "Allow activity access", accent: "Allow", // no peek: the pop-up spans both bottom corners
      screen: shot("06", { taps: [{ x: 287, y: 1101, atWord: "permissions" }] }),
      vo: "and this time make sure you give the necessary activity permissions to the app" },
    { code: "S2", title: "Count your steps", accent: "steps", peek: { expr: "excited", side: "left" },
      screen: shot("07"), anno: { kind: "ring", target: { x: 287, y: 415, w: 270, h: 92, r: 46 }, atWord: "count" },
      vo: "so that we can count your steps." },

    // If no: fix Google Fit
    { code: "S2", title: "Uninstall Google Fit", accent: "Uninstall", peek: { expr: "determined", side: "right" },
      screen: { comp: "play-store-fit", props: { installed: true }, taps: [{ x: PLAY_UNINSTALL.x, y: PLAY_UNINSTALL.y, atWord: "Uninstall" }] },
      vo: "If no, then let's fix this first. Uninstall Google Fit," },
    { code: "S2", title: "Install it again", accent: "Install", peek: { expr: "smile", side: "left" },
      screen: { comp: "play-store-fit", props: { installed: false }, taps: [{ x: PLAY_INSTALL.x, y: PLAY_INSTALL.y, atWord: "Install" }] },
      vo: "Install it again" },
    { code: "S2", title: "Give all permissions", accent: "all", // no peek: the pop-up spans both bottom corners
      screen: shot("10", { taps: [{ x: 287, y: 1100, atWord: "permissions" }] }),
      vo: "and please make sure you give all the necessary permissions so that it can count your steps." },

    // One more thing: smartwatch
    { code: "P2", title: "Smartwatch?", peek: { expr: "wink", side: "right" },
      items: [
        { text: "Connect Google Fit", icon: "watch", atWord: "connect" },
        { text: "Read a guide", icon: "book", atWord: "Read up" },
      ],
      vo: "One more thing: If you are using a smartwatch, please connect your smartwatch to Google Fit. Read up a guide on the internet on how to pair for your watch brand and model." },
    { code: "F2", pose: "happy", title: "Steps flow in", accent: "flow in",
      vo: "Once done, your steps will automatically flow into Koshiqa" },
  ],
};
