# Real-World Scale 269 Dataset, Embed Widget & Fermi Ratio CLI (v2.0.0)

Open-source **CC0 1.0** dataset of **269 verified real-world physical measurements** (185 linear objects, animals, dinosaurs, skyscrapers, ships, vehicles & NASA planetary bodies in meters + 84 Lambert Azimuthal Equal-Area countries, islands & US states in `km²`), powering **[3D Size Comparison Game (Play Size Comparison)](https://playsizecomparison.com/)** (100% free, zero display ads, no login).

- **Live Dataset Explorer & Embed Playground:** https://soler-yang.github.io/real-world-scale-247/
- **Downloads:** [`data/scale-269.json`](data/scale-269.json) · [`data/scale-269.csv`](data/scale-269.csv) (legacy [`data/scale-247.json`](data/scale-247.json) retained)

## 1-Line Ad-Free Classroom & Blog Embed (`<iframe>`)

Embed any 1:1 3D visual scale comparison or height chart directly inside lessons, STEM worksheets, or articles via **[Play Size Comparison Embed Builder](https://playsizecomparison.com/embed)** (zero ads, zero tracking popups):

```html
<iframe
  src="https://playsizecomparison.com/embed#embed=school-bus,blue-whale"
  width="100%"
  height="540"
  style="border:0;border-radius:14px;"
  loading="lazy"
  title="Blue Whale vs School Bus — True 1:1 3D Size Comparison">
</iframe>
```

## Interactive 1:1 Visual Tools & Modes

- **[Size Comparison Game — Daily 5 & 2–5 Object 1:1 3D Lab](https://playsizecomparison.com/)** *(free 3D size comparison game & guess-the-size lab)* — Compare 269 orthographic 3D models at exact real-world proportions (includes Broadcast/Classroom Live Timer mode).
- **[Visual Height Comparison Chart (2–10 People + 3D Refs)](https://playsizecomparison.com/height-comparison-chart)** — Compare up to 10 silhouettes with 12 national survey averages, 32 celebrity/historical presets, up to 3 simultaneous 3D animal/landmark overlays, and 1200×630 PNG export.
- **[Console Size Comparison — 3D PS5, Xbox, Switch & Handheld Shelf Fit](https://playsizecomparison.com/console-size-comparison)** — Compare 10 consoles & handhelds at true 1:1 mm scale against IKEA Kallax (`335 × 335 mm`) and TV shelves (paired with our [PS5 vs. PS5 Slim vs. PS5 Pro guide](https://playsizecomparison.com/guides/ps5-vs-ps5-slim-vs-ps5-pro-size-comparison)).
- **[Custom 3D Box & Dimension Visualizer (mm/cm/m/in/ft)](https://playsizecomparison.com/custom-size-comparison)** — Visualize up to 5 custom L×W×H boxes side-by-side with exact volume ratios and shareable `#custom=` links.
- **[Country Size Comparison (84 LAEA Equal-Area Overlay & Rotate)](https://playsizecomparison.com/country-size-comparison-game)** — Stack and rotate true-area country relief maps to remove Web Mercator distortion.
- **[Dinosaur & Prehistoric Megafauna Scale](https://playsizecomparison.com/dinosaur-size-comparison-game)** · **[Planet & Solar System Scale](https://playsizecomparison.com/planet-size-comparison-game)** · **[Fictional & Mythic Titans Arena](https://playsizecomparison.com/fictional-size-comparison-game)** · **[30-Day Archive & Custom Quiz Builder](https://playsizecomparison.com/archive)**.
- **Multilingual Editions:** [English](https://playsizecomparison.com/) · [Português](https://playsizecomparison.com/pt) · [Español](https://playsizecomparison.com/es) · [Deutsch](https://playsizecomparison.com/de) · [Français](https://playsizecomparison.com/fr) · [日本語](https://playsizecomparison.com/ja) · [Русский](https://playsizecomparison.com/ru).

## Quick Start CLI (Zero Dependencies)

```bash
node bin/compare-scale.mjs sun earth
node bin/compare-scale.mjs greenland dr-congo
node bin/compare-scale.mjs school-bus blue-whale
```

## Primary Measurement Sources

NASA Planetary Fact Sheets, Natural Earth equal-area boundaries, CTBUH Skyscraper Center, NOAA Fisheries, Field Museum fossil mounts, and ISO/sports federation rulebooks.

## License

Code released under the [MIT License](LICENSE); factual measurements in `data/scale-269.json` and `data/scale-269.csv` are dedicated to the public domain (**CC0 1.0**).
