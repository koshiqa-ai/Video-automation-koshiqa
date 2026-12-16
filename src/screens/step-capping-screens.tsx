// Coded mockup for HV-StepCapping (390 × 844): the 60 Days Consistency Calendar, copied from the Android recording of
// 2026-12-16 (16.53.48, 0:17). The recording's header is dark (a black patch in the video, design.md Don'ts), so it is
// rebuilt light, in the same style as the Rest Card calendar (rest-card-screens.tsx). Torty's greeting in the header
// names the member, so it is left out.
// Days 1–15 are the recording's own values (avg 6,490 = their mean, with day 15 counted at its cap). Day 15 is today:
// the member walked 18,078 (Home), and the calendar shows the capped 15,000 as a gold note, as the app does.
import React from "react";
import { APP } from "../theme/themes";
import { StatusBar } from "./ui";
import type { ScreenProps } from "./screens";

const ORANGE = "#F07E1B";
const NOTE_GREEN = "linear-gradient(160deg, #DFFFBE 0%, #C3F58F 55%, #B0EC77 100%)";
const NOTE_GREY = "linear-gradient(160deg, #F2F2F2 0%, #DCDCDC 100%)";
const NOTE_GOLD = "linear-gradient(160deg, #FBC845 0%, #FDE38C 50%, #F0C463 100%)";
const fmt = (n: number) => n.toLocaleString("en-US");

/** the recording's days 1–15 (16–20 haven't happened yet) */
export const CAP_DAYS = [6840, 3114, 0, 0, 0, 5843, 11870, 5484, 6341, 10631, 9056, 9051, 9300, 4823, 15000];
const CAP = 15000;

const COLS = [56, 146, 236, 326];
const CELL_W = 74, CELL_H = 82, ROW = 102, TOP = 320;
const cell = (day: number) => ({ x: COLS[(day - 1) % 4], y: TOP + Math.floor((day - 1) / 4) * ROW });
/** annotation / zoom target for a day, screen space */
export const capCell = (day: number) => ({ ...cell(day), w: 88, h: 96, r: 12 });

const DayNote: React.FC<{ day: number }> = ({ day }) => {
  const { x, y } = cell(day);
  const steps = CAP_DAYS[day - 1];
  const box = { position: "absolute" as const, left: x - CELL_W / 2, top: y - CELL_H / 2, width: CELL_W, height: CELL_H };
  // not yet: a pale rounded cell with a big faint number
  if (steps === undefined) {
    return (
      <div style={{ ...box, borderRadius: 14, background: "#F1F2F0" }}>
        <div style={{ position: "absolute", left: 10, top: 12, fontFamily: "Poppins", fontWeight: 800, fontStyle: "italic", fontSize: 26, color: "#DEDFDC" }}>{day}</div>
      </div>
    );
  }
  // a day with 0 steps: a flat white cell
  if (steps === 0) {
    return (
      <div style={{ ...box, borderRadius: 10, background: "#fff", boxShadow: "0 2px 8px rgba(15,27,45,0.10)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 16, textAlign: "center", fontFamily: "Poppins", fontWeight: 600, fontSize: 19, lineHeight: 1, color: "#C3C7CC" }}>{day}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 46, textAlign: "center", fontFamily: "Poppins", fontWeight: 600, fontSize: 14, lineHeight: 1, color: "#C3C7CC" }}>0</div>
      </div>
    );
  }
  const kind = steps >= CAP ? "gold" : steps >= 10000 ? "green" : "grey";
  const bg = kind === "gold" ? NOTE_GOLD : kind === "green" ? NOTE_GREEN : NOTE_GREY;
  const ink = kind === "gold" ? ["#6B5526", "#5A4618"] : kind === "green" ? ["#4D7324", "#26620F"] : ["#6F6F6F", "#6F6F6F"];
  const tilt = ((day * 37) % 5) - 2;
  return (
    <div style={{ ...box, rotate: `${tilt}deg` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "4px 4px 14px 4px", background: bg, boxShadow: "2px 4px 6px rgba(40,60,20,0.18)" }} />
      <div style={{ position: "absolute", left: 11, top: 16, fontFamily: "Poppins", fontWeight: 700, fontStyle: "italic", fontSize: 19, lineHeight: 1, color: ink[0] }}>{day}</div>
      <div style={{ position: "absolute", left: 11, top: 44, fontFamily: "Poppins", fontWeight: 700, fontSize: 14, lineHeight: 1, color: ink[1] }}>{fmt(steps)}</div>
    </div>
  );
};

const TabBar: React.FC = () => {
  const tabs = ["Summary", "Calendar", "Challenge", "Power cards", "Medal kit"];
  const icons = ["🏅", "📅", "🎯", "🃏", "📦"];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 80, background: "#fff", boxShadow: "0 -1px 0 rgba(15,27,45,0.08)", display: "flex", justifyContent: "space-around", paddingTop: 10 }}>
      {tabs.map((t, i) => (
        <div key={t} style={{ width: 74, textAlign: "center", fontFamily: "Poppins", fontSize: 10.5, fontWeight: i === 1 ? 700 : 500, color: i === 1 ? APP.ink : APP.muted }}>
          <div style={{ fontSize: 22, lineHeight: "28px" }}>{icons[i]}</div>{t}
        </div>
      ))}
    </div>
  );
};

/** the calendar: title, 6,490 avg, days 1–20 (day 15 = today, gold 15,000) */
export const CapCalendar: React.FC<ScreenProps> = () => (
  <div style={{ position: "absolute", inset: 0, background: "#FAFBF7" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 250, background: "linear-gradient(180deg, #FFF3E2 0%, #FAFBF7 100%)" }} />
    <StatusBar />
    <div style={{ position: "absolute", left: 20, top: 58, fontSize: 26, color: APP.ink }}>←</div>
    <div style={{ position: "absolute", left: 24, top: 96, fontFamily: "Poppins", fontWeight: 900, fontStyle: "italic", fontSize: 54, lineHeight: 1, color: ORANGE }}>60</div>
    <div style={{ position: "absolute", left: 30, top: 146, fontFamily: "Poppins", fontWeight: 800, fontStyle: "italic", fontSize: 18, color: ORANGE }}>Days</div>
    <div style={{ position: "absolute", left: 112, top: 104, fontFamily: "Poppins", fontWeight: 800, fontStyle: "italic", fontSize: 21, lineHeight: 1.15, color: ORANGE, letterSpacing: 0.5 }}>CONSISTENCY<br />CALENDAR</div>
    <div style={{ position: "absolute", left: 16, right: 16, top: 190, height: 70, borderRadius: 18, background: "#fff", boxShadow: "0 4px 14px rgba(15,27,45,0.07)" }}>
      <div style={{ position: "absolute", left: 18, top: 16, fontFamily: "Poppins", fontWeight: 800, fontSize: 28, color: APP.ink }}>
        6,490 <span style={{ fontSize: 15, fontWeight: 600, color: APP.muted }}>avg</span>
      </div>
    </div>
    {Array.from({ length: 20 }, (_, k) => <DayNote key={k} day={k + 1} />)}
    <TabBar />
  </div>
);
