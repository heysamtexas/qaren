# Qaren mobile app: v1 spec

Status: locked for build, except the items in section 15.
Source of truth for tone and copy: `index.html` (the landing page).

## 1. What this is

Qaren is a satirical mobile app. It plays as a polished "anonymous neighborhood compliance" product, and the joke is always on the person using it. v1 is a **single-player simulation**: it looks and feels like a live reporting network, and nothing in it is real.

The one-line pitch stays the landing page's: *Now that you have no business of your own, it is time to get involved in everyone else's business.*

## 2. Product rules (locked)

These are what make the app safe to ship under a personal brand. They are not up for trade during the build.

1. **Nothing leaves the device.** No backend, no accounts, no sync, no analytics that carry content.
2. **No real targets.** The app never stores or displays a real address, name, licence plate, face or business. Streets, neighbors, stores and managers come from the fictional content packs.
3. **No real capture.** Camera features show a live preview with a fake overlay. No photo or audio is saved, and the microphone is never opened.
4. **No real contact.** Summon does not call, text, email or notify anyone. Derek does not exist.
5. **The user is the butt of every joke.** Neighbors and staff are competent, kind and unbothered. Every report resolves in a way that shows the reporter was wrong.
6. **It says it is satire.** First launch, the About screen and the store listing all say so in plain words.

## 3. Non-goals for v1

- Multi-user feeds, sharing reports between users, comments or messaging.
- Real geofencing of other people's homes, or any map of the real world.
- Real payments. The paywall is a joke screen.
- Android-specific polish. It must run on Android; it is designed for iPhone.
- A web version. The landing page covers the web.

## 4. Platform and stack

| Area | Decision |
|---|---|
| Framework | Expo (current stable SDK), React Native, TypeScript in strict mode |
| Navigation | `expo-router`, file-based: a tab layout plus modal stacks |
| State | Zustand, persisted with AsyncStorage |
| Motion | `react-native-reanimated`, `expo-haptics` |
| Notifications | `expo-notifications`, local scheduling only |
| Camera | `expo-camera`, preview only |
| Location | `expo-location`, foreground and optional, used once to set "home" |
| Map | Hand-drawn SVG scenes with `react-native-svg`. No map SDK |
| Fonts | Bricolage Grotesque (display), Figtree (body), DM Mono (labels) |
| Tests | Jest for the engines in section 8, Maestro for the two core flows |
| Targets | iOS 17 and later, Android 13 and later, portrait only |

The app lives in `qaren-app/` beside this file (Expo SDK 58, created from the default template). Run it with `npx expo start` from that folder.

## 5. Structure

Two modes share one shell. **Home** is the HOA product. **Go** is the summon-a-manager product.

Tabs in Home mode: **Feed**, **Map**, **Report** (centre button), **Board**, **Me**.
In Go mode the centre button becomes **Summon** and Map shows the store floor plan.

Mode switching:
- Manual: a Home / Go switch at the top of Feed. This always works.
- Automatic (optional): the user taps "This is my subdivision" once. The app stores that single coordinate on the device and flips to Go when the phone is more than 800 m from it while the app is open. Declining location permission loses nothing but the automatic flip.

## 6. Screens

| Screen | What it shows | Notes |
|---|---|---|
| Onboarding (3 cards) | The pitch, "Anonymous: always", the satire notice | No sign-up. Ends on "Start noticing" |
| Feed | Greeting ("Good morning, Anonymous."), Nearby / Watching / Mine, report cards | Matches the hero phone on the landing page |
| Report detail | Title, body, fake photo count, timeline, final status | Status line always undercuts the reporter |
| Report flow | Category, detail chips, optional Lawn Height AI, tone picker, submit | Section 7.1 |
| Lawn Height AI | Camera preview, ruler overlay, a reading | Reading is always 3.6 in against a 3.5 in limit |
| Map | Illustrated cul-de-sac, 14 houses, pins for open reports | Tap a house to add it to the watchlist |
| Board | Standing agenda, motions to vote on, bylaws | Locked behind the Board Member joke paywall until Concern Score 500 |
| Summon | Store floor plan, manager dot, bottom sheet | Matches the Qaren Go phone on the landing page. Section 7.2 |
| Go tools | Pre-Summon, Coupon Arbitration, "I Know The Owner" badge, Tone Detector, Line Audit, Receipt Mode | Each is one screen with one generated result |
| Me | Concern Score, streak, badges, plan, Classic Mode, About | |
| Paywall | Concerned, Very Concerned, Board Member | Every button ends at "Linda has been notified" |
| About | "Qaren is not a real app", the six rules in section 2, credits | Reachable in two taps from anywhere |

**Classic Mode** is an in-app setting: Times New Roman, blue underlined links, large text, all-caps post titles. It restyles through the theme tokens and changes no behavior.

## 7. Core flows

### 7.1 Report (Home)

1. Pick a category: Lawn, Bins, Vehicle, Paint, Noise, Children, Something Unfamiliar.
2. Pick two or three detail chips, generated for that category. There is no free-text field, which keeps real names and addresses out by construction.
3. Pick a tone: Firm, Disappointed, Certified Mail.
4. Submit. The citation sticker slams onto the screen with a haptic.
5. The report enters Feed under Mine as **Filed**.
6. It advances on timers: **Under review** after 20 s, **Escalated** after 2 min, **Resolved** after 10 min, each with a local notification.
7. The resolution is drawn from the category's punchline list ("Status: it was a holiday", "Status: she brought me a plate").

### 7.2 Summon (Go)

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Requesting: tap Summon
    Requesting --> EnRoute: 3 s, manager assigned
    EnRoute --> Arrived: 4 min countdown, runs at 20x
    Arrived --> Resolved: tap "This is acceptable"
    Arrived --> Requesting: tap Escalate, level + 1
    EnRoute --> Requesting: tap Escalate, level + 1
    Resolved --> Idle: rate the manager
    Requesting --> Review: level would exceed 4
    Review --> Idle: review "posted"
```

- Levels: 1 The manager, 2 The manager's manager, 3 Regional, 4 Corporate, then A Strongly Worded Review.
- The countdown shows four minutes and runs in twelve seconds.
- Cancel is always visible, always struck through, and never works. Tapping it shows "Derek has already left the stockroom."
- Rating: the star control accepts one or two stars only. Three to five are disabled.
- Corporate plays hold music with a position counter that goes up.
- The Review is a generated 900-word draft, shown in full and "posted" to nowhere.

## 8. Engines

Three pure modules, each unit-tested, each seeded so a given seed gives the same output.

| Module | Input | Output |
|---|---|---|
| `generateReport(category, chips, seed)` | Player choices | Title, body, street, photo count, punchline |
| `generateAmbientFeed(day, seed)` | Day number | Eight to twelve reports "from other members" for Nearby |
| `summonMachine(state, event)` | State and event | Next state, timers to schedule, copy keys |

Ambient reports are the ones on the landing page plus the content pack. They are authored, never user-written.

## 9. Content packs

All copy lives in JSON under `content/`, so jokes ship without code changes.

| File | Minimum for v1 |
|---|---|
| `streets.json` | 12 fictional streets (Larkspur Ln, Marigold Ct, Birchview Dr, Quail Hollow, Fox Run, …) |
| `reports.json` | 15 per category, 105 in total, each with a punchline |
| `chips.json` | 8 detail chips per category |
| `managers.json` | 10 managers across the four levels, each with tenure and a "has done nothing wrong" line |
| `stores.json` | 6 fictional store types with floor plans (grocery, pharmacy, garden centre, bank, restaurant, big-box) |
| `gotools.json` | 20 results per Go tool |
| `notifications.json` | 40 local notification lines |
| `review.json` | Sentence bank for the 900-word review |

Writing rule for every entry: the complainer misreads something ordinary, and the other party is gracious. "Something Unfamiliar" entries are about the reporter's lack of curiosity, never about the neighbor's culture being odd.

## 10. Data model

```ts
type Mode = 'home' | 'go';
type Category = 'lawn' | 'bins' | 'vehicle' | 'paint' | 'noise' | 'children' | 'unfamiliar';
type ReportStatus = 'filed' | 'review' | 'escalated' | 'resolved';

interface Report {
  id: string;
  category: Category;
  title: string;
  body: string;
  street: string;          // from streets.json only
  photoCount: number;      // a number, never photos
  tone: 'firm' | 'disappointed' | 'certified';
  status: ReportStatus;
  punchline: string;
  createdAt: number;
  mine: boolean;
}

interface Summon {
  id: string;
  storeId: string;
  level: 1 | 2 | 3 | 4;
  managerId: string;
  state: 'requesting' | 'enRoute' | 'arrived' | 'resolved' | 'review';
  startedAt: number;
  rating?: 1 | 2;
}

interface Profile {
  concernScore: number;
  streakDays: number;
  badges: string[];
  plan: 'concerned' | 'veryConcerned' | 'boardMember';
  watchlist: number[];      // house numbers on the illustrated map
  homeCoord?: { lat: number; lon: number };  // device only, optional
  classicMode: boolean;
  seed: number;
}
```

## 11. Scoring

- **Concern Score:** +10 per report, +25 per escalation, +40 per summon, +100 for reaching the Review.
- **Streak:** days in a row with a report or a summon. Missing a day sends "The street went unwatched yesterday."
- **Badges (12 for v1):** First Citation, Citation of the Month, Four Minutes Late (bins), Regional Reached, Hold Music Survivor, Linda's Rival, and six more from the content pack.
- **Leaderboard:** a fixed list of fictional members. The player can reach second place. Linda is always first.

## 12. Notifications

Local only, opt-in on first report, at most three a day, quiet from 9 pm to 8 am. Examples: "A bin on Larkspur Ln has been at the curb for 4 minutes." "Derek is back from lunch."

## 13. Design

Tokens come from the landing page: Compliant White `#F2F4EC`, Hedge `#11231A`, Lawn `#1E7B40`, Citation `#FF5A1F`, Agreeable Greige `#D3CCBC`. The app icon is `assets/icon-1024.png`; the in-app mark is `assets/logo-mark.svg`.

Accessibility: Dynamic Type up to XXL without clipping, 44 pt touch targets, VoiceOver labels on every control, Reduce Motion replaces the sticker slam and the map pulse with fades.

## 14. Milestones

| Milestone | Scope | Done when |
|---|---|---|
| M0 Shell | Expo project, tabs, theme tokens, fonts, onboarding, About | Runs on an iPhone through Expo Go, and Classic Mode toggles |
| M1 Home | Feed, report flow, report detail, timers, notifications, `generateReport`, `generateAmbientFeed` | A report can be filed and reaches Resolved with a punchline, and the engine tests pass |
| M2 Go | Mode switch, Summon machine and screen, escalation, rating, Review | The Maestro flow runs from Summon through all four levels to a posted review |
| M3 Depth | Map, watchlist, Lawn Height AI, six Go tools, Board, scoring, badges, paywall | Every screen in section 6 is reachable, and the content minimums in section 9 are met |
| M4 Ship | Icons, splash, store listing copy, privacy labels, TestFlight | A TestFlight build is installed by the group chat |

Each milestone ends with the app runnable. Nothing in M1 or M2 depends on M3.

## 15. Open decisions

| Decision | Options | Default if nobody decides |
|---|---|---|
| Brand color | Keep green and orange, or move to the logo's purple and yellow | Keep green and orange, logo in monochrome |
| Distribution | TestFlight only, or public App Store | TestFlight only |
| Product name for Go | Qaren Go, Qaren Anywhere | Qaren Go |
| Automatic mode switch | Ship in v1, or manual switch only | Ship it, optional |

## 16. Risks

- **App Store review.** A public listing risks rejection as a joke app with thin utility, or for appearing to enable harassment. The satire notice, the simulation rules and no real capture are the answer. TestFlight avoids the question.
- **Screenshots travel without context.** A screenshot of a "report" can be read as real. The fictional street names and the status punchlines are the guard, so no report card should ever render without its punchline once resolved.
- **Content volume.** The app is as funny as its content packs. About 300 authored lines are needed for v1, and that writing is the long pole, not the code.
