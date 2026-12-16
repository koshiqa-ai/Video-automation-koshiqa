// Koshiqa help-video LAYOUT SYSTEM (v4) — the small, fixed set every video reuses.
// Slide data + geometry only (no React), so Node scripts and design.md can read the same numbers.
//
//   S1–S4  phone screen layouts (S4 = no Torty only)
//   F1–F2  full Torty + text (no phone)
//   P1–P2  pointer slides (full screen, no phone): numbered / icons
//   T1–T2  steps: full-screen list ("table of contents") / progress timeline over a phone layout
//   K1–K8  annotations
import type { TimedLayoutScene } from "./faq-layouts";

type MockScreen = NonNullable<TimedLayoutScene["screen"]>;
type Tap = NonNullable<MockScreen["taps"]>[number];
/** a real screenshot (from a screen recording) shown inside the phone.
 *  `taps` and annotation targets are given in IMAGE pixels; the builder converts them. */
export type ShotScreen = {
  image: string; w: number; h: number;
  taps?: (Omit<Tap, "at"> & { at?: number; /** tap when this word is spoken */ atWord?: string })[];
  /** cross-fade to a second screenshot of the same size (e.g. the same screen after an action) */
  then?: { image: string; at?: number; atWord?: string; /** small confetti burst as the second image lands */ confetti?: boolean };
};
/** a chat-thread mockup (no real screen exists for it): messages pop in as they're spoken */
export type ChatScreen = {
  chat: {
    /** the thread is seen from Koshiqa's side: the header is the member, their messages on the left, ours on the right.
     *  avatar: an image path, or null/omitted for a plain person icon (never a real member's photo) */
    name: string; subtitle?: string; avatar?: string | null;
    /** a message that is only emoji (e.g. "💚") is drawn large, without a bubble */
    messages: { from: "member" | "koshiqa"; text: string; at?: number; atWord?: string }[];
    typing?: { at?: number; atWord?: string; from?: "member" | "koshiqa" };
  };
};
export type Screen = MockScreen | ShotScreen | ChatScreen;
export const isShot = (s?: Screen): s is ShotScreen => !!s && "image" in s;
export const isChat = (s?: Screen): s is ChatScreen => !!s && "chat" in s;
/** screenshot → phone screen (390 × 844): fit to width, cut off the recording's own status bar (top 5.5%: clock +
 *  the screen recorder's red timer) and start the app content under a clean 44 px status bar; extra height is lost
 *  at the bottom (home-indicator area). */
export const SHOT_STATUS_BAR = 0.055;
export const SHOT_TOP = 44;
export const shotFit = (w: number, h: number) => {
  const k = 390 / w;
  const cut = h * SHOT_STATUS_BAR * k;
  return { k, offY: SHOT_TOP - cut, cut, height: h * k };
};
/** flat-style Torty poses (public/torty/flat, cut from the expression sheet) */
export type FlatPose = "idle" | "smile" | "happy" | "excited" | "thinking" | "surprised" | "worried" | "sad" | "confused" | "shy" | "wink" | "determined" | "sleeping";
export type PeekExpr = Exclude<FlatPose, "sleeping">;
export type PeekSide = "left" | "right";
export type PhoneLayout = "S1" | "S2" | "S3" | "S4";

// ───────── geometry (1080 × 1920) ─────────
export const PHONE_W0 = 414; // phone incl. bezel at scale 1
export const PHONE_H0 = 868;
export const LS = {
  margin: 70,
  headline: { top: 80, size: 84, maxWords: 4 }, // one line, centred
  phoneTopUnderHeadline: 230,
  /** phone bottom for S1/S2 — the same with or without Torty; a peeking Torty overlaps the phone's bottom corner */
  phoneBottom: 1850,
  /** area Torty covers in his corner (keep the element being explained out of it) */
  peekZone: { w: 330, h: 470 },
  peek: { height: 490, sink: 30, centreX: 150, tilt: 10 }, // head + arms + shell down to the hips; cut edge sinks 30px below the frame
  closeUp: { scale: 2.3, bottomWithTorty: 1300, bottomNoTorty: 1480, headlineGap: 90 }, // S3 headline must clear his head
  fullTorty: { height: 1000, textSize: 104, top: 300, gap: 70 }, // height = body (feet to head), effect marks extra
  list: { headingTop: 430, headingSize: 104, top: 620, badge: 140, text: 70, gap: 64, eyebrowTop: 350, maxItems: 4 },
  timeline: { y: 96, dot: 76, xs: [220, 540, 860], labelSize: 34 },
  // FAQ
  question: { dotsTop: 440, badgeTop: 520, badge: 260, textTop: 860, textSize: 104, maxWords: 7, dotsGap: 70 },
  answer: { verdictTop: 300, verdictSize: 120, subGap: 28, subSize: 56, subMaxWords: 12, tortyTop: 700, tortyHeight: 900 },
  // explainer concept scenes (heading 104 px at headingTop; content centred in 0–1560, above the peek)
  concept: { headingTop: 300, headingSize: 104 },
  cNumber: { eyebrowTop: 500, valueTop: 600, valueSize: 320, unitSize: 120, labelTop: 1000, labelSize: 64 },
  // C5 bar build-up: one bar (base + bonus) against a target line, labels to its right, the sum underneath
  cBar: { barX: 250, barW: 220, baseY: 1190, topY: 640, labelX: 540, labelSize: 52, valueSize: 78, dayTop: 1215, sumTop: 1320, sumSize: 66 },
  cTrio: { top: 780, circle: 240, xs: [200, 540, 880], labelSize: 48 },
  cCompare: { top: 600, w: 450, h: 700, gap: 40 },
  cFlow: { ys: [460, 820, 1180], node: 200, labelSize: 48 },
};

export type Geo = { x: number; y: number; s: number };
const centred = (s: number, y: number): Geo => ({ x: (1080 - PHONE_W0 * s) / 2, y, s });

/** phone geometry for a layout, with or without a peeking Torty */
export const phoneGeo = (layout: PhoneLayout, torty: boolean): Geo => {
  const bottom = LS.phoneBottom;
  if (layout === "S1") return centred((bottom - LS.margin) / PHONE_H0, LS.margin);
  if (layout === "S2") return centred((bottom - LS.phoneTopUnderHeadline) / PHONE_H0, LS.phoneTopUnderHeadline);
  const s = LS.closeUp.scale;
  if (layout === "S3") return centred(s, (torty ? LS.closeUp.bottomWithTorty : LS.closeUp.bottomNoTorty) - PHONE_H0 * s);
  return centred(s, LS.phoneTopUnderHeadline); // S4: rises from the bottom edge
};
/** where the headline goes for a layout (null = no headline) */
export const headlineTop = (layout: PhoneLayout, torty: boolean) =>
  layout === "S1" ? null : layout === "S3" ? (torty ? LS.closeUp.bottomWithTorty : LS.closeUp.bottomNoTorty) + LS.closeUp.headlineGap : LS.headline.top;

// ───────── slides ─────────
export type AnnoKind = "tap" | "hold" | "swipe" | "ring" | "spotlight" | "tooltip" | "success" | "hand";

export type LSSlide = {
  code: string;
  row: number;
  name: string;
  kind: "phone" | "full-torty" | "pointer" | "toc" | "timeline" | "anno"
    // FAQ videos
    | "question" | "answer"
    // explainer videos (concept scenes, no phone)
    | "c-number" | "c-trio" | "c-compare" | "c-flow" | "c-bar"
    // explainer motion scenes E1–E14 (src/explainer)
    | "motion";
  layout?: PhoneLayout;
  peek?: { expr: PeekExpr; side: PeekSide };
  title?: string;
  accent?: string;
  screen?: Screen;
  fullTorty?: { pose: FlatPose; textOnTop: boolean };
  list?: { style: "num" | "icon" | "toc"; eyebrow?: string; items: { text: string; icon?: string }[]; times: number[] };
  timeline?: { labels: string[]; current: number };
  /** FAQ question card: its number and how many questions the video has */
  q?: { n: number; total: number };
  /** FAQ answer card: the supporting line under the verdict (title) + Torty's pose */
  answer?: { sub: string; pose: FlatPose };
  /** C1 big number */
  number?: { value: number; decimals?: number; prefix?: string; unit?: string; label: string; /** seconds: the count-up starts (default 0.3) */ at?: number };
  /** C2 trio / C4 flow: items appear at `times`; `image` = a public/ image instead of an icon */
  nodes?: { text: string; icon?: string; image?: string }[];
  nodeTimes?: number[];
  /** E1–E14 motion scene: its code and content (defaults fill gaps) */
  motion?: { code: string; m?: Record<string, unknown> };
  /** C3 compare: left = the wrong way, right = the right way */
  compare?: { left: { title: string; result: string }; right: { title: string; result: string }; times: [number, number] };
  anno?: { kind: AnnoKind; target?: { x: number; y: number; w: number; h: number; r?: number }; label?: string; /** seconds into the slide (default 0.6; success 0.9) */ at?: number };
  /** C5 bar build-up: a day's actual steps, then the bonus stacked on top to the target; times = [base, bonus, sum] */
  bar?: { label: string; base: number; add: number; baseLabel: string; addLabel: string; times: [number, number, number] };
  /** phone slides: camera push-in on the whole phone towards a point (screen coords) at `at` seconds */
  zoom?: { x: number; y: number; scale: number; at: number };
  /** the headline appears only at `titleAt` seconds (e.g. C5: the result's name after the sum is built) */
  titleAt?: number;
  /** F1 intro: the headline changes with the voice (steps at `at` s), Torty's pose follows, and an optional day
   *  card lifts from `lift.base` to `lift.target` (appears at lift.at, turns green at lift.liftAt) */
  intro?: { steps: { title: string; accent?: string; pose?: FlatPose; at: number }[]; lift?: { day: number; base: number; target: number; at: number; liftAt: number; tone?: "gold"; badge?: string } };
  /** S1 chat: a full-frame illustration first (e.g. the member typing), then the phone comes in at `until` seconds */
  lead?: { art: "woman-typing"; until: number };
  /** phone slides: the headline first, large and alone in the middle, then it moves up and the phone rises (one focal point at a time) */
  titleFirst?: boolean;
  sec: number;
};

const phoneRow = (row: number, side: PeekSide | null): LSSlide[] => {
  const peek = (l: PeekExpr, r: PeekExpr) => (side ? { peek: { expr: side === "left" ? l : r, side } } : {});
  const tag = side ? ` · peek ${side}` : " · no Torty";
  const list: LSSlide[] = [
    { code: "S1", row, kind: "phone", layout: "S1", name: `Phone${tag}`, ...peek("thinking", "smile"), screen: { comp: "home-tabbar", taps: [{ x: 146, y: 796, at: 1.6 }] }, sec: 3.4 },
    { code: "S2", row, kind: "phone", layout: "S2", name: `Phone + headline${tag}`, ...peek("happy", "surprised"), title: "Pick a contest", accent: "contest", screen: { comp: "contest-list", taps: [{ x: 195, y: 300, at: 1.6 }] }, sec: 3.4 },
    { code: "S3", row, kind: "phone", layout: "S3", name: `Close-up + headline${tag}`, ...peek("excited", "wink"), title: "Tap Join", accent: "Join", screen: { comp: "contest-detail", detailTaps: [1.6, 999] }, sec: 3.4 },
  ];
  list.push({ code: "S4", row, kind: "phone", layout: "S4", name: `Close-up top + headline${tag}`, ...peek("determined", "confused"), title: "Your steps", accent: "steps", screen: { comp: "home" }, sec: 3.4 });
  return list;
};

const T_LIST = [0.6, 1.2, 1.8];
export const LS_SLIDES: LSSlide[] = [
  ...phoneRow(1, "left"),
  ...phoneRow(2, "right"),
  { code: "F1", row: 3, kind: "full-torty", name: "Text on top, Torty below", title: "Walk 10K steps daily", accent: "10K", fullTorty: { pose: "excited", textOnTop: true }, sec: 3.2 },
  { code: "F2", row: 3, kind: "full-torty", name: "Torty on top, text below", title: "See you there!", accent: "there!", fullTorty: { pose: "wink", textOnTop: false }, sec: 3.2 },
  ...phoneRow(4, null),
  {
    code: "P1", row: 5, kind: "pointer", name: "Numbered pointers · peek left", title: "Count your steps", accent: "steps", peek: { expr: "thinking", side: "left" }, sec: 3.6,
    list: { style: "num", items: [{ text: "Go to Google Fit" }, { text: "Open the steps" }, { text: "Check mail" }], times: T_LIST },
  },
  {
    code: "P2", row: 5, kind: "pointer", name: "Icon pointers · peek right", title: "Why join?", accent: "join?", peek: { expr: "happy", side: "right" }, sec: 3.6,
    list: { style: "icon", items: [{ text: "Win medals", icon: "trophy" }, { text: "Earn koins", icon: "gift" }, { text: "Walk together", icon: "user" }], times: T_LIST },
  },
  {
    code: "T1", row: 6, kind: "toc", name: "Steps list (full screen)", title: "Join a contest", accent: "contest", peek: { expr: "excited", side: "left" }, sec: 3.6,
    list: { style: "toc", eyebrow: "IN THIS VIDEO", items: [{ text: "Open Contests" }, { text: "Pick a contest" }, { text: "Tap Join" }], times: T_LIST },
  },
  {
    code: "T2", row: 6, kind: "timeline", layout: "S2", name: "Progress timeline on phone", peek: { expr: "smile", side: "right" }, sec: 3.6,
    timeline: { labels: ["Open Contests", "Pick a contest", "Tap Join"], current: 1 }, screen: { comp: "contest-list", taps: [{ x: 195, y: 300, at: 1.8 }] },
  },
  // annotations — all on S2 · no Torty; the headline slot names the annotation
  { code: "K1", row: 7, kind: "anno", layout: "S2", name: "Tap", title: "Tap", anno: { kind: "tap" }, screen: { comp: "home-tabbar", taps: [{ x: 146, y: 796, at: 1.0 }] }, sec: 3 },
  { code: "K2", row: 7, kind: "anno", layout: "S2", name: "Long press", title: "Long press", anno: { kind: "hold" }, screen: { comp: "home", taps: [{ x: 195, y: 520, at: 0.9, kind: "hold" }] }, sec: 3 },
  { code: "K3", row: 7, kind: "anno", layout: "S2", name: "Swipe", title: "Swipe", anno: { kind: "swipe" }, screen: { comp: "home-sync", taps: [{ x: 195, y: 210, at: 0.8, kind: "swipe-down" }] }, sec: 3.4 },
  { code: "K4", row: 7, kind: "anno", layout: "S2", name: "Highlight ring", title: "Highlight ring", anno: { kind: "ring", target: { x: 318, y: 82, w: 112, h: 46, r: 23 } }, screen: { comp: "home" }, sec: 3 },
  { code: "K5", row: 7, kind: "anno", layout: "S2", name: "Spotlight", title: "Spotlight", anno: { kind: "spotlight", target: { x: 195, y: 520, w: 366, h: 86, r: 22 } }, screen: { comp: "home" }, sec: 3 },
  { code: "K6", row: 7, kind: "anno", layout: "S2", name: "Label tooltip (dark)", title: "Label tooltip", anno: { kind: "tooltip", target: { x: 318, y: 82, w: 112, h: 46 }, label: "Your koins" }, screen: { comp: "home" }, sec: 3 },
  { code: "K7", row: 7, kind: "anno", layout: "S2", name: "Success", title: "Success", anno: { kind: "success" }, screen: { comp: "contest-detail", detailTaps: [-10, 0.5] }, sec: 3.4 },
  { code: "K8", row: 7, kind: "anno", layout: "S2", name: "Torty hand tap", title: "Torty hand tap", anno: { kind: "hand", target: { x: 146, y: 796, w: 0, h: 0 } }, screen: { comp: "home-tabbar", taps: [{ x: 146, y: 796, at: 1.3 }] }, sec: 3.4 },
];

export const LS_ROWS = [
  "1 · Torty peeking (left)",
  "2 · Torty peeking (right)",
  "3 · Full Torty",
  "4 · No Torty",
  "5 · Pointers",
  "6 · Steps",
  "7 · Annotations",
];

const fr = (s: number) => Math.round(s * 30);
export const lsTimeline = () => {
  let t = 0;
  return LS_SLIDES.map((s) => {
    const from = t;
    const duration = fr(s.sec);
    t += duration;
    return { ...s, from, duration };
  });
};
export const lsDuration = () => LS_SLIDES.reduce((a, s) => a + fr(s.sec), 0);

export type Cue = { src: string; frame: number; volume: number };
type TimedSlide = LSSlide & { from: number; duration: number };
/** Soft UI sound cues for any timed list of slides (review reel or a real video) */
export const cuesFor = (list: TimedSlide[]): Cue[] => {
  const pack = "sfx/packs/soft";
  return list.flatMap((s) => {
    const c: Cue[] = [];
    if (s.from > 0) c.push({ src: `${pack}/transition.wav`, frame: s.from - 3, volume: 0.2 });
    for (const t of s.screen?.taps ?? []) c.push({ src: `${pack}/tap.wav`, frame: s.from + fr(t.at), volume: 0.45 });
    for (const t of s.screen?.detailTaps ?? []) if (t >= 0 && t < 100) c.push({ src: `${pack}/tap.wav`, frame: s.from + fr(t), volume: 0.45 });
    for (const t of s.list?.times ?? []) c.push({ src: `${pack}/pop.wav`, frame: s.from + fr(t), volume: 0.28 });
    if (s.peek) c.push({ src: `${pack}/pop.wav`, frame: s.from + 10, volume: 0.16 });
    const k = s.anno?.kind;
    const at = s.anno?.at;
    if (k === "ring" || k === "spotlight" || k === "tooltip") c.push({ src: `${pack}/focus.wav`, frame: s.from + fr(at ?? 0.6), volume: 0.3 });
    if (k === "success") c.push({ src: `${pack}/success.wav`, frame: s.from + fr(at ?? 0.9), volume: 0.32 });
    if (k === "hand") c.push({ src: `${pack}/transition.wav`, frame: s.from + fr(0.35), volume: 0.12 });
    if (s.kind === "timeline") c.push({ src: `${pack}/focus.wav`, frame: s.from + fr(0.5), volume: 0.25 });
    if (s.kind === "question") c.push({ src: `${pack}/focus.wav`, frame: s.from + 8, volume: 0.3 });
    if (s.kind === "answer") c.push({ src: `${pack}/pop.wav`, frame: s.from + 6, volume: 0.28 });
    for (const t of s.nodeTimes ?? []) c.push({ src: `${pack}/pop.wav`, frame: s.from + fr(t), volume: 0.28 });
    if (s.compare) {
      c.push({ src: `${pack}/pop.wav`, frame: s.from + fr(s.compare.times[0]), volume: 0.24 });
      c.push({ src: `${pack}/success.wav`, frame: s.from + fr(s.compare.times[1]), volume: 0.22 });
    }
    if (s.kind === "c-number") c.push({ src: `${pack}/success.wav`, frame: s.from + fr(1.3), volume: 0.24 });
    if (s.bar) {
      c.push({ src: `${pack}/pop.wav`, frame: s.from + fr(s.bar.times[0]), volume: 0.24 });
      c.push({ src: `${pack}/pop.wav`, frame: s.from + fr(s.bar.times[1]), volume: 0.26 });
      c.push({ src: `${pack}/success.wav`, frame: s.from + fr(s.bar.times[2]), volume: 0.24 });
    }
    const then = s.screen && "then" in s.screen ? (s.screen as ShotScreen).then : undefined;
    if (then?.confetti) c.push({ src: `${pack}/success.wav`, frame: s.from + fr((then.at ?? 1.5) + 0.15), volume: 0.26 });
    return c;
  });
};
export const lsCues = () => cuesFor(lsTimeline());

/** the frame used for the review grid (late in each slide, after its animation) */
export const lsStillFrame = (s: { from: number; duration: number; anno?: LSSlide["anno"] }) =>
  s.anno?.kind === "success" ? s.from + 48 : s.anno?.kind === "hand" ? s.from + 39 : s.anno?.kind === "swipe" ? s.from + 34 : s.from + s.duration - 8;
