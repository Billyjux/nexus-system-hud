# N.E.X.U.S. System HUD

[![Latest release](https://img.shields.io/github/v/release/Billyjux/nexus-system-hud)](https://github.com/Billyjux/nexus-system-hud/releases/latest) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

A sci-fi HUD wallpaper for Windows that shows what your PC is doing in real time: CPU, GPU, RAM, network, battery and the music that's playing, plus the weather and live market prices, around an animated reactor core that pulses with your music.

It runs in [Lively Wallpaper](https://github.com/rocksdanister/lively), a free and open-source animated wallpaper app.

![N.E.X.U.S. System HUD preview](docs/preview.jpg)

<sub>Screenshot rendered with sample data. On your PC it shows your own hardware.</sub>

## Features

- **Reactor core** in the centre showing CPU load; it glows and pulses faster when your PC works harder, and **kicks with the bass** of whatever music you play. The inner ring shows GPU load.
- **Processor and graphics panels** with the hardware names, load % and live 90-second graphs.
- **Memory, network and power panels**: RAM used and total, download and upload speed, battery level and charging state.
- **Event log** with live alerts (CPU spikes, GPU under heavy load, memory pressure, heavy downloads, low battery) plus ambient status messages.
- **Audio channel**: the song or video currently playing (title, artist, cover) and an audio visualizer that reacts to your sound.
- **Weather panel** (optional): temperature, conditions, humidity, wind and a 3-day forecast, with a **sun arc** showing where the sun is between sunrise and sunset. Your city is **detected automatically**, or you can type any city or district.
- **Markets strip** (optional): live prices for up to 6 cryptocurrencies (gold via PAX Gold) with 24h change, and up to 4 currency pairs (e.g. EUR/USD, USD/MAD).
- **Study modules** (optional, off by default): your class timetable (**NOW / NEXT** with an alert 10 minutes before, plus one-off **cancellations and extra sessions**), **deadline countdowns**, **flashcards** that show the question first and the answer halfway through, and a **focus timer** (Pomodoro) that turns the reactor into a countdown and tracks your daily focus minutes and streak. See [Study modules](#study-modules).
- **Clock, date and a greeting** that changes with the time of day, with your name if you set it.
- **8 colour themes plus an Auto theme** that changes with the time of day, and an optional faint, slowed-down HUD video in the background.
- **Lightweight**: 30 FPS cap (15/30/60 selectable), no blur effects, only the reactor area is animated, and it stops drawing when hidden.
- **Scales to any screen**: designed at 1920x1080 and fits 1366x768, 1536x864 (125% scaling), 2560x1440, 4K and multi-monitor setups.

| Cyber magenta | Matrix green | Violet / pink |
|---|---|---|
| ![Magenta theme](docs/preview-magenta.jpg) | ![Green theme](docs/preview-green.jpg) | ![Violet theme](docs/preview-violet.jpg) |

## Install

1. Install **Lively Wallpaper** (free) from the [official GitHub releases](https://github.com/rocksdanister/lively/releases) or the Microsoft Store. The publisher must be **rocksdanister**; paid copies with a similar name are not the real app.
2. Download **[`NexusSystemHUD.zip`](https://github.com/Billyjux/nexus-system-hud/releases/latest/download/NexusSystemHUD.zip)** from the [latest release](https://github.com/Billyjux/nexus-system-hud/releases/latest).
3. Drag the zip into the Lively window, or click **+ (Add wallpaper)** and choose the zip. Don't drag `index.html` on its own.
4. Click **N.E.X.U.S. System HUD** in your Lively library to set it as your wallpaper.

## Customise

Right-click the wallpaper in Lively and choose **Customise**:

| Setting | What it does |
|---|---|
| Your name | Adds your name to the greeting ("GOOD EVENING, ALEX") |
| Colour theme | Classic cyan / orange, Cyber magenta / cyan, Matrix green / blue, Gold / red, Red alert / yellow, Violet / pink, Ice white / blue, Ember orange / cyan, or **Auto** (cyan in the morning, green in the afternoon, gold at sunset, violet at night) |
| Music-reactive core | The reactor pulses with the bass of the music playing |
| Weather panel | Turns the weather + sun arc panel on or off |
| Location | `auto` detects your city from your internet connection (re-checked every 3 hours, so it follows you when you move). Or type a city or district (`London`, `Ain Sebaa`) or coordinates (`33.60,-7.54`) |
| Units | Celsius + km/h or Fahrenheit + mph |
| Markets strip | Turns the bottom price strip on or off |
| Crypto | CoinGecko ids, comma separated (e.g. `bitcoin,ethereum,solana`). `pax-gold` follows the gold price |
| Currency pairs | e.g. `EUR/USD,USD/MAD,GBP/JPY` (rates update hourly) |
| Study data link | Optional online copy of `study.js` (e.g. a GitHub Gist Raw link) |
| Timetable / Deadlines / Flashcards / Focus timer | Turn each study module on or off |
| Flashcard decks | Only show these decks (comma separated), e.g. `Electronics,Physics` |
| Seconds per flashcard | How long each card stays (the answer appears halfway) |
| Focus session length / Focus session button | Pomodoro length and start/stop |
| Animation frame rate | 15, 30 (default) or 60 FPS. Use 15 if you run it on several screens |
| Background video | Turns the faint HUD video on or off (off by default; it costs extra CPU/GPU) |
| Background video speed | 0.25x to 1x |

## Study modules

![Study modules](docs/preview-study.jpg)

Turn them on in **Customise → STUDY**. Your data lives in one small file, `study.js`.

**Easiest: use the [study editor](https://billyjux.github.io/nexus-system-hud/editor/)** (works on phone and PC). Fill in your week with a form, add one-off changes, deadlines and flashcards, preview NOW / NEXT, then download `study.js` or copy it into a Gist. Nothing is uploaded; your draft stays in your browser.

Or write it by hand:

```js
STUDY = {
  "timetable": [
    { "day": "Mon", "start": "08:30", "end": "10:30", "course": "Mathematics", "room": "A101" }
  ],
  "changes": [
    { "date": "2026-12-17", "cancel": "Mathematics" },
    { "date": "2026-12-18", "start": "14:00", "end": "16:00", "course": "Mathematics (make-up)", "room": "A101" }
  ],
  "deadlines": [
    { "title": "Physics lab report", "date": "2026-12-22", "time": "23:59" }
  ],
  "flashcards": [
    { "deck": "Electronics", "front": "Ohm's law", "back": "U = R x I" }
  ],
  "focus": { "work": 25, "break": 5, "longBreak": 15, "longEvery": 4 }
}
```

- **Days**: `Mon`–`Sun` or French `Lun`–`Dim`. **Times**: `08:30` or `8h30`. **Dates**: `YYYY-MM-DD` (`time` is optional, default 23:59).
- Everything after `STUDY =` is plain JSON, so keep the quotes and commas.
- **`changes`** apply only on their date, on top of the weekly timetable: `cancel` removes that class that day (add `start` to target one session), and an entry with `start`/`end`/`course` adds an extra or moved session. The HUD shows **CANCELLED** and **EXTRA** tags and logs today's changes. Past changes are ignored.

### Where to keep the file

**Option A: on your PC.** Edit `study.js` inside the wallpaper's folder in Lively's library (right-click the wallpaper in Lively and open its folder). It's re-read every 10 minutes.

**Option B: online, editable from your phone (recommended).**
1. Go to [gist.github.com](https://gist.github.com), paste the content of `study.js` (or the JSON after `STUDY =`), name the file `study.json`, and create a **secret gist**.
2. Click **Raw** and copy the link. Remove the long code between `/raw/` and the file name so it always points to the latest version, e.g. `https://gist.githubusercontent.com/you/abc123/raw/study.json`.
3. Paste it in **Customise → Study data link**.

Edit the gist from any device; the wallpaper picks up the change within about 10 minutes. If the link fails, it falls back to `study.js`.

> A secret gist is unlisted, not private: anyone with the link can read it. Don't put sensitive information in it.

### Focus timer

Start or stop a session with the **Focus session** button in Customise, or by clicking the reactor if you enable **Lively → Settings → Wallpaper → Input → Mouse**. The outer ring becomes the session progress, breaks turn it cyan, and finished sessions are logged and added to **FOCUS TODAY / STREAK**, saved on your PC.

## Troubleshooting

**The bottom line says "DEMO FEED // NO LIVE DATA".** Lively isn't sending system data, so the numbers are simulated. Remove the wallpaper from your library and add the zip again (the zip contains the settings that ask Lively for system data).

**The data freezes when a window is maximized or fullscreen.** That's Lively saving power. In Lively, open **Settings → Performance** and set **"Other application fullscreen"** to **play** instead of pause. With several monitors, set the display pause rule to **per screen**.

**The GPU panel shows the wrong graphics adapter** (for example a DisplayLink USB dock). Lively reports one adapter, and on some systems it picks a virtual one. CPU, RAM and network are not affected.

**My PC got slower after installing it.** Each screen runs its own copy of the wallpaper. Set **Animation frame rate** to 15 FPS, keep the background video off, and consider running the HUD on one screen only. If your extra monitors are on a USB/DisplayLink dock, any animation there costs CPU, because the dock compresses every changed frame; a static image is best on those screens. In Lively, keep **Settings → Performance → "Other application fullscreen"** on **pause**.

**The weather shows the wrong place.** Automatic location works at city level from your internet connection, and VPNs or some mobile networks can place you in another city. Type your city or district in **Location** instead.

**Why can't it show individual apps like Task Manager?** Lively only gives wallpapers system totals, not the list of running processes.

## Privacy and data sources

Everything runs locally in the wallpaper. When the optional modules are on, it requests public data from:

| Module | Service | What is sent |
|---|---|---|
| Weather, city search | [Open-Meteo](https://open-meteo.com) | The coordinates or city name |
| Auto location | [ipwho.is](https://ipwho.is), fallback [GeoJS](https://www.geojs.io) | Nothing but the request itself (they see your IP address, like any website) |
| Crypto prices | [CoinGecko](https://www.coingecko.com) | The coin ids |
| Currency rates | [ExchangeRate-API open access](https://www.exchangerate-api.com/docs/free) | Nothing |
| Study data link | The address you enter (e.g. GitHub Gist) | Nothing |

Turn a module off in Customise and it makes no requests. No accounts or API keys are needed.

## How it works

The wallpaper is a single HTML page (`wallpaper/index.html`) with no dependencies. Lively passes system data to it through JavaScript callbacks, enabled in `LivelyInfo.json` with `--system-information --system-nowplaying --audio`:

| Callback | Data |
|---|---|
| `livelySystemInformation(json)` | CPU / GPU / RAM / network, about once a second |
| `livelyCurrentTrack(json)` | Title, artist and cover of the media playing |
| `livelyAudioListener(array)` | 128 audio levels for the visualizer |
| `livelyPropertyListener(name, value)` | Settings from the Customise panel |

When opened in a normal browser it runs in demo mode with simulated data, which makes it easy to edit.

### Build the zip yourself

Zip the five files inside `wallpaper/` (`index.html`, `study.js`, `LivelyInfo.json`, `LivelyProperties.json`, `thumbnail.jpg`) so they sit at the root of the zip.

PowerShell:

```powershell
Compress-Archive -Path wallpaper\* -DestinationPath NexusSystemHUD.zip -Force
```

## Contributing

Ideas, bug reports and pull requests are welcome. Some ideas: more themes, temperature sensors, a compact layout for small screens, translations.

## Credits

- Background HUD clip: [Futuristic HUD interface display](https://www.pexels.com/video/futuristic-hud-interface-display-visualization-30744462/) from Pexels (free under the Pexels License), streamed from Pexels when the wallpaper runs.
- Built for [Lively Wallpaper](https://github.com/rocksdanister/lively) by rocksdanister.

## License

[MIT](LICENSE) © 2026 Billy Jux
