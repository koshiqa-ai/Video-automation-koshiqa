// A help video = an ordered list of slides, each one a layout code from design.md.
// Pure data (no React) so Node scripts can read it too.
import type { AnnoKind, FlatPose, PeekExpr, PeekSide, Screen } from "../data/layout-system";
import type { MotionCode, MotionContent } from "../explainer/motion-data";

/** a coded mockup (`{ comp }`, see SCREENS.md) or a real screenshot (`{ image, w, h }`, taps in image px) */
export type { Screen };
export type LayoutCode =
  | "S1" | "S2" | "S3" | "S4" | "F1" | "F2" | "P1" | "P2" | "T1" | "T2" // all video types
  | "Q" | "A" // FAQ: question card, answer card (an answer with a screen uses S2)
  | "C1" | "C2" | "C3" | "C4" | "C5" // explainer: big number, trio, compare, flow, bar build-up
  | MotionCode; // explainer motion scenes E1–E14 (design.md §11, src/explainer/motion-data.ts)

export type VideoSlide = {
  /** layout from design.md §3 */
  code: LayoutCode;
  /** the voiceover line for this slide (one or two sentences) */
  vo?: string;
  /** minimum length in seconds; the slide also grows to fit its voiceover */
  minSec?: number;
  /** headline (S2–S4), full-Torty text (F1/F2) or list heading (P1/P2/T1) */
  title?: string;
  accent?: string;
  /** corner peek; required on P/T slides, optional on S slides, not allowed on F slides */
  peek?: { expr: PeekExpr; side: PeekSide };
  /** F1/F2 only */
  pose?: FlatPose;
  /** S1–S4, T2: a mockup `{ comp, taps }` or a screenshot `{ image: "screens/<id>/NN.png", w, h, taps }` (image px) */
  screen?: Screen;
  /** one annotation per slide (K1–K3 come from `screen.taps`; these are K4–K8). On screenshots, target is in image px. */
  anno?: { kind: Exclude<AnnoKind, "tap" | "hold" | "swipe">; target?: { x: number; y: number; w: number; h: number; r?: number }; label?: string; at?: number; /** show it when this word is spoken */ atWord?: string };
  /** P1/P2/T1: the points; `times` default to 0.6 s apart from 0.6 s */
  items?: { text: string; icon?: string; image?: string; atWord?: string }[];
  times?: number[];
  /** T2: which step is current (0-based); labels come from the video's `steps` */
  step?: number;
  /** A: the supporting line under the verdict (`title`), up to 12 words */
  sub?: string;
  /** C1: the number; `title` becomes the small eyebrow above it */
  number?: { value: number; decimals?: number; prefix?: string; unit?: string; label: string; /** count up as this word is spoken (default: as the slide starts) */ atWord?: string };
  /** C2 (3 things) / C4 (3 stages): `items` with `icon` or `image`; `atWord` syncs each one to the voiceover */
  /** E1–E14: the scene's content (see MotionContent); anything left out uses the reel's example. E9/E13 also use `screen`. */
  motion?: { [K in MotionCode]: Partial<MotionContent[K]> }[MotionCode];
  /** C5: one day's bar: `base` (actual steps) then `add` (bonus) stacked to the target; atWords = [base, bonus, sum] */
  bar?: { label: string; base: number; add: number; baseLabel: string; addLabel: string; atWords?: [string, string, string] };
  /** phone slides: camera push-in towards a point of the screenshot (image px), when `atWord` is spoken */
  zoom?: { x: number; y: number; scale: number; at?: number; atWord?: string };
  /** phone slides: headline alone first, then the phone (design.md §3, one focal point at a time) */
  titleFirst?: boolean;
  /** show the headline only when this word is spoken (C5: the name of the result comes at the end) */
  titleAtWord?: string;
  /** F1 intro (the first slide): the headline follows the voice. steps[0] shows from the start; each next step at its
   *  atWord. `lift`: a day card appears at atWord and lifts from base to target at liftAtWord (design.md §3 F1) */
  intro?: { steps: { title: string; accent?: string; pose?: FlatPose; atWord?: string }[]; lift?: { day: number; base: number; target: number; atWord: string; liftAtWord: string; /** "gold": a capped/boosted day (Booster Card); default grey → green */ tone?: "gold"; /** badge art that pops onto the card's corner at the lift, e.g. "screens/HV-BoosterCard/art-rocket-badge.png" */ badge?: string } };
  /** S1 chat: a full-frame illustration while the story starts; the phone comes in when `untilWord` is spoken */
  lead?: { art: "woman-typing"; untilWord: string };
  /** C3: wrong way (left) vs right way (right); each card appears at its atWord */
  compare?: { left: { title: string; result: string; atWord?: string }; right: { title: string; result: string; atWord?: string } };
};

export type VideoType = "walkthrough" | "faq" | "explainer";

export type HelpVideoSpec = {
  /** walkthrough (default): how to do a task · faq: 5–6 quick Q&As · explainer: what a feature is and why it matters */
  type?: VideoType;
  /** composition id, e.g. "HV-JoinContest" */
  id: string;
  /** the question the video answers */
  question: string;
  lang: "en" | "hi";
  /** step labels shared by T1 and every T2 (2–3 words each) */
  steps?: string[];
  slides: VideoSlide[];
  /** ElevenLabs voice overrides for this video (fields of src/data/voices.json), e.g. { voiceId: "…", speed: 1.05 } */
  voice?: { voiceId?: string; model?: string; languageCode?: string; stability?: number; similarity?: number; style?: number; speed?: number; speakerBoost?: boolean; stitch?: boolean };
  /** background music under the whole video (design.md §8); default the house bed, null = none */
  music?: string | null;
};
