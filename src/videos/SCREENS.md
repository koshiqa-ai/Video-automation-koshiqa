# App screens available to help videos

**Real screenshots (default for production videos):** `screen: { image: "screens/<id>/NN.png", w, h, taps }`, made by `scripts/storyboard-import.py` from an approved storyboard. Taps and annotation targets are in **image pixels** (look at the screenshot to find the button centre). Give `atWord` instead of `at` and the tap lands when that word is spoken. The renderer fits the shot to the phone width, removes the recording's status bar (red timer included) and draws a clean one.

**Before → after on one screen:** add `then: { image: "screens/<id>/NNb.png", atWord: "…" }` to a screenshot and the second image crossfades in (0.3 s) when that word is spoken, e.g. a calendar day going from 4,200 to 10,000 (`src/videos/rest-card.ts`, slide 6). The two images must be the same size and framing.

**Chat thread (story moments with no app screen):** `screen: { chat: { name, subtitle?, avatar?, messages: [{ from: "member"|"koshiqa", text, atWord }], typing?: { atWord, from? } } }` draws a messaging thread (`src/screens/chat.tsx`), seen from Koshiqa's side: the header is the member (plain person icon unless `avatar` is given), **member messages on the left, Koshiqa's on the right**. Bubbles pop in at `at`/`atWord` (let them land a sentence ahead of the voice so there is time to read), the typing dots stop when that side's next message arrives, an emoji-only message (e.g. `"💚"`) pops in large without a bubble, and the thread scrolls when full. Use it only for real messages, with the member's consent, and never show their name or photo. A quoted question lands as it is spoken. To open the story on the moment itself, add `lead: { art: "woman-typing", untilWord }` to the S1 slide: a full-frame illustration (`src/screens/illustrations.tsx`, a member typing on her phone, no name or likeness) plays while the voice sets the scene, then the phone rises in when `untilWord` is spoken (start the first message at that word).

**HDR recordings:** iPhone recordings are often HDR (PQ/HLG). `scripts/recording-frames.py` detects this and tone-maps to SDR, so frames aren't washed-out grey.

**Coded mockups (demos only):**

The phone shows coded mockups of the Koshiqa app (`src/screens/`). Each screen is **scripted**: its first tap triggers a fixed response (e.g. `home-tabbar` always opens the contest list). The `x, y` you give only places the cursor, so use the tap targets below. Coordinates are in phone-screen space, **390 × 844**.

| `comp` | Shows | Tap targets (x, y) | What the tap does |
|---|---|---|---|
| `home` | Home: greeting, koin chip, step ring, contest card, trees card | koin chip (318, 82) · step ring (195, 290) · Diwali Dash card (195, 520) · trees card (195, 616) | nothing (use for highlights, long-press, tooltips) |
| `home-tabbar` | Home with the tab bar | Home (49, 796) · **Contests (146, 796)** · Rewards (244, 796) · Profile (341, 796) | first tap opens the contest list |
| `home-sync` | Home, steps out of date | swipe down from (195, 210), `kind: "swipe-down"` | pull to refresh, steps count up |
| `contest-list` | Contests tab: Diwali Dash 10K, Monsoon Miles | Diwali Dash card (195, 300) | opens contest detail |
| `contest-detail` | Contest detail → confirm sheet → success | use `detailTaps: [join, confirm]` (seconds; `-10` = already happened, `999` = never). Join/Confirm buttons sit at (195, 772) | join opens the confirm sheet; confirm shows "You're in!" |
| `koins-1` | Home with koin balance | koin chip (318, 82) | opens Rewards |
| `koins-2` | Rewards catalogue | first reward (104, 330) | opens the reward |
| `koins-3` | Reward detail | Redeem (195, 772) | redeems |
| `koins-redeemed` | Redeemed confirmation | — | — |
| `rest-calendar-top` | Consistency calendar, top: "60 Days" title, 12,347 avg, days 1–20 (green 10K+) | — | — |
| `rest-calendar` | Calendar scrolled to days 9–36; day 22 grey 4,200 at (146, 416), cell 84 × 92. `props: { liftAtWord, confetti }` turns day 22 into a green 10,000 note with the palm badge as that word is spoken | — | — |
| `cap-calendar` | 60 Days Consistency Calendar (HV-StepCapping): 6,490 avg, days 1–20 from the 2026-12-16 recording; day 15 (today) is a gold 15,000 (capped). `capCell(day)` gives a day's target, e.g. day 15 at (236, 626) | — | — |
| `power-card` | Power card: two Rest Cards (real card art) at (195, 273) 372 × 166, "Earn more cards" panel | — | — |

The three Rest Card mockups (`src/screens/rest-card-screens.tsx`, 2026-11-20) replace the recordings' calendar and Power card screens: the recordings' dark tops looked like a black patch. A spec passes extra props with `screen: { comp, props }`; a `…AtWord` prop resolves to seconds. `zoom` works on mockups too (coordinates in screen space).

**Annotation targets** use the same coordinates plus a size, e.g. the koin chip is `{ x: 318, y: 82, w: 112, h: 46, r: 23 }`, a full-width card `{ x: 195, y: 520, w: 366, h: 86, r: 22 }`.

**Bottom-corner rule:** a peeking Torty covers about the bottom 160 px × 110 px of the screen on his side (bottom-left: Home tab; bottom-right: Profile tab). Never tap or highlight there; put him on the other side.

**Missing a screen?** Don't fake it with a wrong screen. Use P1/P2 or F1/F2 for that beat, or add a new mockup in `src/screens/` and a row here.
