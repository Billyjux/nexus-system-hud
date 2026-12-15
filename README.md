# N.E.X.U.S. System HUD

[![Latest release](https://img.shields.io/github/v/release/Billyjux/nexus-system-hud)](https://github.com/Billyjux/nexus-system-hud/releases/latest) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

A sci-fi HUD wallpaper for Windows that shows what your PC is doing in real time: CPU, GPU, RAM, network, battery and the music that's playing, around an animated reactor core.

It runs in [Lively Wallpaper](https://github.com/rocksdanister/lively), a free and open-source animated wallpaper app.

![N.E.X.U.S. System HUD preview](docs/preview.jpg)

<sub>Screenshot rendered with sample data. On your PC it shows your own hardware.</sub>

## Features

- **Reactor core** in the centre showing CPU load; it glows and pulses faster when your PC works harder. The inner ring shows GPU load.
- **Processor and graphics panels** with the hardware names, load % and live 90-second graphs.
- **Memory, network and power panels**: RAM used and total, download and upload speed, battery level and charging state.
- **Event log** with live alerts (CPU spikes, GPU under heavy load, memory pressure, heavy downloads, low battery) plus ambient status messages.
- **Audio channel**: the song or video currently playing (title, artist, cover) and an audio visualizer that reacts to your sound.
- **Clock, date and a greeting** that changes with the time of day, with your name if you set it.
- **4 colour themes** and an optional faint, slowed-down HUD video in the background.
- **Lightweight**: 30 FPS cap (15/30/60 selectable), no blur effects, only the reactor area is animated, and it stops drawing when hidden.
- **Scales to any screen**: designed at 1920x1080 and fits 1366x768, 1536x864 (125% scaling), 2560x1440, 4K and multi-monitor setups.

| Cyber magenta | Matrix green |
|---|---|
| ![Magenta theme](docs/preview-magenta.jpg) | ![Green theme](docs/preview-green.jpg) |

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
| Colour theme | Classic cyan / orange, Cyber magenta / cyan, Matrix green / blue, Gold / red |
| Animation frame rate | 15, 30 (default) or 60 FPS. Use 15 if you run it on several screens |
| Background video | Turns the faint HUD video on or off (off by default; it costs extra CPU/GPU) |
| Background video speed | 0.25x to 1x |

## Troubleshooting

**The bottom line says "DEMO FEED // NO LIVE DATA".** Lively isn't sending system data, so the numbers are simulated. Remove the wallpaper from your library and add the zip again (the zip contains the settings that ask Lively for system data).

**The data freezes when a window is maximized or fullscreen.** That's Lively saving power. In Lively, open **Settings → Performance** and set **"Other application fullscreen"** to **play** instead of pause. With several monitors, set the display pause rule to **per screen**.

**The GPU panel shows the wrong graphics adapter** (for example a DisplayLink USB dock). Lively reports one adapter, and on some systems it picks a virtual one. CPU, RAM and network are not affected.

**My PC got slower after installing it.** Each screen runs its own copy of the wallpaper. Set **Animation frame rate** to 15 FPS, keep the background video off, and consider running the HUD on one screen only. If your extra monitors are on a USB/DisplayLink dock, any animation there costs CPU, because the dock compresses every changed frame; a static image is best on those screens. In Lively, keep **Settings → Performance → "Other application fullscreen"** on **pause**.

**Why can't it show individual apps like Task Manager?** Lively only gives wallpapers system totals, not the list of running processes.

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

Zip the four files inside `wallpaper/` (`index.html`, `LivelyInfo.json`, `LivelyProperties.json`, `thumbnail.jpg`) so they sit at the root of the zip.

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
