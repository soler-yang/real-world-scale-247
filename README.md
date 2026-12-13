# Real-World Scale 269 + Wave 2 Reference Datasets, Embed Widget & Fermi Ratio CLI (v3.0.0)

Open-source reference datasets powering **[3D Size Comparison Game (playsizecomparison.com)](https://playsizecomparison.com/)** (100% free, zero display ads, no login):

- **Core 269-Item Metric & Equal-Area Dataset (CC0 1.0):** [`data/scale-269.json`](data/scale-269.json) · [`data/scale-269.csv`](data/scale-269.csv) *(185 orthographic objects, animals, dinosaurs, skyscrapers, ships, vehicles & NASA planetary bodies in meters + 84 Lambert Azimuthal Equal-Area countries, islands & US states in `km²`; legacy [`data/scale-247.json`](data/scale-247.json) retained)*
- **Wave 2 Sourced Reference Tables (New in v3.0.0):**
  - [`data/wave2-us-mattress-13.json`](data/wave2-us-mattress-13.json) — 13 US mattress standards + per-person width vs CPSC `16 CFR 1241` crib minimum (**CC0 1.0**)
  - [`data/wave2-dog-breeds-18.json`](data/wave2-dog-breeds-18.json) — 16 dog breeds + Gray Wolf + Maine Coon sex-specific withers height & body-length ranges with primary sources (**CC0 1.0**)
  - [`data/wave2-cities-ghsl-30-summary.json`](data/wave2-cities-ghsl-30-summary.json) — 30 global Urban Centres area & polygon/hole summary derived from European Commission JRC `GHS-UCDB 2025` 1 km grid (**CC BY 4.0**, see [`data/GHSL_COPYRIGHT.txt`](data/GHSL_COPYRIGHT.txt))
  - [`data/wave2-laptop-chassis-13.json`](data/wave2-laptop-chassis-13.json) — 13 dated 13″–18″ closed laptop chassis dimensions (mm & kg) with official manufacturer spec URLs checked `2026-12-13` (**CC0 1.0**)
  - [`data/wave2-srd521-creature-sizes.json`](data/wave2-srd521-creature-sizes.json) — 5E creature combat spaces (`Tiny` through `Gargantuan`) & carrying capacities from **SRD 5.2.1** (**CC BY 4.0**, see attribution below)
- **Live Dataset Explorer & Embed Playground:** https://soler-yang.github.io/real-world-scale-247/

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

## Interactive 1:1 Visual Scale Tools & Modes

- **[Size Comparison Game — Daily 5 & 2–5 Object 1:1 3D Lab](https://playsizecomparison.com/)** — Compare 269 orthographic 3D models at exact real-world proportions with shareable Guess-vs-Reality PNG reveal cards.
- **[Visual Height Comparison Chart (Up to 20 People + Local Photos)](https://playsizecomparison.com/height-comparison-chart)** — Compare silhouettes or 100% browser-local photos (zero upload, head/foot calibration), eyeline/shoulder landmarks, 12 national survey averages, and 16:9 or 9:16 PNG export.
- **[Bed & Mattress Size Comparison + Bedroom Fit Checker](https://playsizecomparison.com/bed-size-comparison)** — Compare 13 US mattress sizes at 1:1 scale with per-person width, sleeper length check, and outer bed-frame walkway clearance.
- **[Dog Size Comparison — 16 Breeds, Gray Wolf & Maine Coon](https://playsizecomparison.com/dog-size-comparison)** — Withers-height anchored side profiles beside a 175 cm adult reference with sex-specific ranges.
- **[City Size Comparison — 30 Global Urban Centres (JRC GHSL 2025)](https://playsizecomparison.com/city-size-comparison)** — Drag and rotate equal-area LAEA city footprints (preserving all 21 interior holes) on a single 1 km global grid definition.
- **[Laptop Size Comparison — Closed Chassis & Sleeve Fit Checker](https://playsizecomparison.com/laptop-size-comparison)** — Overlay 13 dated 13″–18″ laptops on A4 or US Letter paper with side-profile thickness and 3-axis sleeve/bag clearance.
- **[Screen & Monitor Size Comparison (1:1 Active Panel & PPI)](https://playsizecomparison.com/screen-size-comparison)** · **[Console Size Comparison (PS5, Xbox, Switch & Handhelds)](https://playsizecomparison.com/console-size-comparison)** · **[Custom 3D Box Visualizer](https://playsizecomparison.com/custom-size-comparison)**.
- **[DnD Size Chart (SRD 5.2.1) & 300 DPI Printable Battle Mat](https://playsizecomparison.com/dnd-size-chart)** — Compare 5E combat spaces on a 5 ft grid and export a true `300 DPI` (`1 in = 5 ft`) battle-mat PNG with a 1-inch calibration ruler.
- **[Country Size Comparison (84 LAEA Maps)](https://playsizecomparison.com/country-size-comparison-game)** · **[Dinosaur Scale](https://playsizecomparison.com/dinosaur-size-comparison-game)** · **[Planet Scale](https://playsizecomparison.com/planet-size-comparison-game)** · **[Fictional Titans](https://playsizecomparison.com/fictional-size-comparison-game)**.
- **Multilingual Editions:** [English](https://playsizecomparison.com/) · [Português](https://playsizecomparison.com/pt) · [Español](https://playsizecomparison.com/es) · [Deutsch](https://playsizecomparison.com/de) · [Français](https://playsizecomparison.com/fr) · [日本語](https://playsizecomparison.com/ja) · [Русский](https://playsizecomparison.com/ru).

## Quick Start CLI (Zero Dependencies)

```bash
node bin/compare-scale.mjs sun earth
node bin/compare-scale.mjs greenland dr-congo
node bin/compare-scale.mjs school-bus blue-whale
```

## Primary Measurement Sources & Licenses

- Code is released under the [MIT License](LICENSE).
- Core factual measurements (`data/scale-269.json`, `data/scale-269.csv`, `data/wave2-us-mattress-13.json`, `data/wave2-dog-breeds-18.json`, `data/wave2-laptop-chassis-13.json`) are dedicated to the public domain (**CC0 1.0**), compiled from NASA Planetary Fact Sheets, Natural Earth, CTBUH, NOAA, Field Museum, CPSC `16 CFR 1241`, kennel club standards, and official manufacturer specifications.
- **GHSL Urban Centre Attribution (CC BY 4.0):** `data/wave2-cities-ghsl-30-summary.json` is derived from European Commission Joint Research Centre `GHS-UCDB 2025` (`R2024A V1.1`, DOI `10.2905/1a338be6-7eaf-480c-9664-3a8ade88cbcd`); full copyright notice in [`data/GHSL_COPYRIGHT.txt`](data/GHSL_COPYRIGHT.txt).
- **SRD 5.2.1 Attribution (CC BY 4.0):** This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode. *(Unofficial 5E-compatible dataset, not affiliated with Wizards of the Coast.)*
