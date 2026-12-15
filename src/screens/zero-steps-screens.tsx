// Coded mockups for HV-ZeroSteps (390 × 844), copied from the Android recordings of 2026-12-15.
// The recordings' account chooser and Play Store sheets have a black/dark top (status bar, the Play Store page behind
// the sheet), which reads as a black patch in the video (design.md Don'ts), so they are rebuilt here, light.
// Real art is cropped from the recordings: the Koshiqa logo, the Google Fit icon and Google Fit's own Play Store
// screenshots (public/screens/HV-ZeroSteps/art-*). The chooser's accounts are made up and neutral (no real names).
import React from "react";
import { Img, staticFile } from "remotion";
import { APP } from "../theme/themes";
import { Icon, StatusBar, press, prog } from "./ui";
import type { ScreenProps } from "./screens";

const SANS = "Roboto, Inter, sans-serif";
const G_BLUE = "#0B57D0";
const LINE = "#E3E6EA";
const art = (n: string) => staticFile(`screens/HV-ZeroSteps/art-${n}.png`);

/** made-up accounts (illustrative): the first one is "the right email id" */
const ACCOUNTS = [
  { init: "Y", color: "#2E7D32", name: "Your Name", email: "yourname@gmail.com" },
  { init: "Y", color: "#1A73E8", name: "Your Name", email: "yourname.work@gmail.com" },
  { init: "F", color: "#C2185B", name: "Family", email: "family.home@gmail.com" },
];
const ROW0 = 262, ROW_H = 74;
/** tap target: the first account row */
export const CHOOSER_FIRST = { x: 195, y: ROW0 + ROW_H / 2, w: 330, h: ROW_H - 6, r: 14 };

/** Google's "Choose an account to continue to koshiqa" dialog over Koshiqa's Account Settings (lightly dimmed) */
export const AccountChooser: React.FC<ScreenProps> = ({ f, taps }) => {
  const sel = prog(f, taps[0] + 1, 6);
  const rows = ["Google Fit Account", "Your Profile", "Your Past Contests", "Your Passes", "Your Rewards", "Your Referrals", "Contact Us"];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F6F7F9", fontFamily: SANS, color: APP.ink }}>
      {/* the page behind: Account Settings */}
      <StatusBar />
      <div style={{ position: "absolute", left: 16, top: 56, fontSize: 24 }}>←</div>
      <div style={{ position: "absolute", left: 16, top: 98, fontFamily: "Poppins", fontWeight: 700, fontSize: 26 }}>Account Settings</div>
      <div style={{ position: "absolute", left: 14, right: 14, top: 280, height: 520, borderRadius: 18, background: "#fff" }}>
        {rows.map((r, i) => <div key={r} style={{ position: "absolute", left: 22, top: 22 + i * 70, fontFamily: "Poppins", fontSize: 15 }}>{r}</div>)}
      </div>
      {/* scrim: light, so the screen never reads as a dark patch */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,27,45,0.30)" }} />
      {/* the dialog */}
      <div style={{ position: "absolute", left: 22, right: 22, top: 74, height: 640, borderRadius: 28, background: "#fff", boxShadow: "0 18px 40px rgba(15,27,45,0.22)" }}>
        <Img src={art("koshiqa-logo")} style={{ position: "absolute", left: 173 - 28, top: 26, width: 56, height: 57 }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 100, textAlign: "center", fontSize: 25, fontWeight: 400 }}>Choose an account</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 142, textAlign: "center", fontSize: 15, color: "#3C4043" }}>to continue to koshiqa</div>
        {ACCOUNTS.map((a, i) => {
          const y = ROW0 - 74 + i * ROW_H;
          return (
            <div key={a.email} style={{ position: "absolute", left: 10, right: 10, top: y, height: ROW_H - 2, borderRadius: 14, display: "flex", alignItems: "center", gap: 14, padding: "0 14px", boxSizing: "border-box",
              background: i === 0 ? `rgba(11,87,208,${0.08 * sel})` : "transparent", scale: String(i === 0 ? press(f, taps[0]) : 1), borderBottom: i === 0 && sel > 0 ? "none" : `1px solid ${LINE}` }}>
              <div style={{ width: 38, height: 38, borderRadius: 19, background: a.color, color: "#fff", fontSize: 18, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{a.init}</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 500 }}>{a.name}</div>
                <div style={{ fontSize: 13.5, color: "#5F6368", marginTop: 2 }}>{a.email}</div>
              </div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 24, right: 24, top: ROW0 - 74 + 3 * ROW_H + 14, display: "flex", alignItems: "center", gap: 18, fontSize: 16, fontWeight: 500 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3C4043" strokeWidth="1.8" strokeLinecap="round"><path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M19 8v6M16 11h6" /></svg>
          Add another account
        </div>
        <div style={{ position: "absolute", left: 24, right: 24, top: ROW0 - 74 + 3 * ROW_H + 62, borderTop: `1px solid ${LINE}`, paddingTop: 16, fontSize: 13.5, lineHeight: 1.45, color: "#3C4043" }}>
          To continue, Google will share your name, email address and profile picture with koshiqa. Before using this app, review its <span style={{ color: G_BLUE }}>privacy policy</span> and <span style={{ color: G_BLUE }}>terms of service</span>.
        </div>
      </div>
    </div>
  );
};

const BTN_Y = 344, BTN_H = 44;
/** tap targets on the Play Store page */
export const PLAY_UNINSTALL = { x: 22 + 81, y: BTN_Y + BTN_H / 2, w: 162, h: BTN_H, r: 22 };
export const PLAY_INSTALL = { x: 195, y: BTN_Y + BTN_H / 2, w: 346, h: BTN_H, r: 22 };

/** Google Fit's page in the Play Store (as in the recording's sheet, full page and light).
 *  installed: Uninstall + Open (recording 0:11.6); otherwise Install (0:07.6). The tapped button presses at taps[0]. */
export const PlayStoreFit: React.FC<ScreenProps & { installed?: boolean }> = ({ f, taps, installed }) => {
  const stat = (top: React.ReactNode, bottom: string, x: number) => (
    <div style={{ position: "absolute", left: x, top: 254, textAlign: "center", width: 90 }}>
      <div style={{ fontSize: 15, fontWeight: 600, color: "#1F1F1F", height: 22, display: "flex", alignItems: "center", justifyContent: "center", gap: 3 }}>{top}</div>
      <div style={{ fontSize: 12.5, color: "#444746", marginTop: 3 }}>{bottom}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontFamily: SANS, color: "#1F1F1F" }}>
      <StatusBar />
      <div style={{ position: "absolute", left: 22, top: 58, fontSize: 21, color: "#444746", letterSpacing: "-0.01em" }}>Google Play</div>
      <div style={{ position: "absolute", left: 318, top: 56, fontSize: 22, color: "#444746", lineHeight: 1 }}>⋮</div>
      <div style={{ position: "absolute", left: 350, top: 60 }}><Icon name="x" size={20} color="#444746" /></div>
      <div style={{ position: "absolute", left: 22, top: 112, fontSize: 15, fontWeight: 500, color: G_BLUE }}>Google LLC</div>
      <div style={{ position: "absolute", left: 22, top: 136, width: 340, fontSize: 30, lineHeight: 1.18, fontWeight: 400 }}>Google Fit: Activity Tracking</div>
      <Img src={art("google-fit")} style={{ position: "absolute", left: 14, top: 240, width: 66, height: 67 }} />
      {stat(<>4.1 <span style={{ fontSize: 12 }}>★</span></>, "6L reviews", 82)}
      {stat(<span style={{ border: "1.5px solid #1F1F1F", borderRadius: 3, fontSize: 11, padding: "0 3px", lineHeight: "16px" }}>3+</span>, "Rated for 3+", 182)}
      {stat("10Cr+", "Downloads", 282)}
      {installed ? (
        <>
          <div style={{ position: "absolute", left: 22, top: BTN_Y, width: 162, height: BTN_H, borderRadius: 22, border: "1.5px solid #747775", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15.5, fontWeight: 500, color: G_BLUE, scale: String(press(f, taps[0])), background: `rgba(11,87,208,${0.1 * prog(f, taps[0] + 1, 6)})` }}>Uninstall</div>
          <div style={{ position: "absolute", left: 206, top: BTN_Y, width: 162, height: BTN_H, borderRadius: 22, background: G_BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15.5, fontWeight: 500, color: "#fff" }}>Open</div>
        </>
      ) : (
        <div style={{ position: "absolute", left: 22, top: BTN_Y, width: 346, height: BTN_H, borderRadius: 22, background: G_BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15.5, fontWeight: 500, color: "#fff", scale: String(press(f, taps[0])) }}>Install</div>
      )}
      <Img src={art("fit-screens")} style={{ position: "absolute", left: 22, top: 420, width: 346, height: 153, borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 22, right: 22, top: 606, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 19, fontWeight: 500 }}>
        About this app <Icon name="chevron" size={22} color="#444746" />
      </div>
      <div style={{ position: "absolute", left: 22, right: 22, top: 644, fontSize: 14.5, lineHeight: 1.45, color: "#444746" }}>Coaching you to a healthier and more active life</div>
    </div>
  );
};
