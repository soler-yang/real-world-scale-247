# Real-World Scale 247 Dataset & Fermi Ratio CLI

Open-source JSON dataset of **247 verified real-world metric dimensions** spanning everyday objects, prehistoric megafauna, world landmarks, vehicles, equal-area country/state footprints (`km²`), and Solar System bodies (`m`), extracted from the interactive 3D browser game **[Play Size Comparison](https://playsizecomparison.com/)**.

## Live Interactive 3D Modes

- **[Play Size Comparison (Daily 3D Scale Game)](https://playsizecomparison.com/)** — Compare 247 orthographic 3D models side-by-side in real metric proportions.
- **[Fermi Estimation Game (Blind-Eye 3D Ratio Mode)](https://playsizecomparison.com/fermi-estimation-game)** — Estimate exact multipliers on a logarithmic slider before revealing the side-by-side 3D scene.
- **[Country Size Comparison Game (True Equal-Area km²)](https://playsizecomparison.com/country-size-comparison-game)** — Escape Web Mercator distortion across 84 countries, territories, and US states.
- **[Dinosaur Size Comparison Game (14 Prehistoric 3D Models)](https://playsizecomparison.com/dinosaur-size-comparison-game)** — Compare *Velociraptor*, *T. rex*, *Spinosaurus*, *Brachiosaurus*, *Argentinosaurus*, *Megalodon*, and *Titanoboa* in 1:1 3D beside humans and school buses (part of the live site's 269 orthographic 3D models).
- **[Planet & Space Size Comparison Game](https://playsizecomparison.com/planet-size-comparison-game)** — Compare Ceres, Earth's Moon, Mars, Earth, Jupiter, Saturn's rings, and the Sun.

## Quick Start (Zero Dependencies)

```bash
node bin/compare-scale.mjs sun earth
# The Sun (1,392,700,000 m) is 109.30x Planet Earth (12,742,000 m)

node bin/compare-scale.mjs alaska texas
# Alaska (US State) (1,723,337 km2) is 2.48x Texas (US State) (695,662 km2)
```

## Deep-Dive Scale Reference Guides

- [Sun vs. Earth and Jupiter Size Comparison](https://playsizecomparison.com/guides/sun-vs-earth-and-jupiter-size-comparison)
- [Texas and Alaska vs. Europe True Land Area](https://playsizecomparison.com/guides/texas-and-alaska-vs-europe-size-comparison)
- [Why Mercator Maps Lie About Greenland and Africa](https://playsizecomparison.com/guides/mercator-projection-country-size-myths)
- [Moose Size Comparison to Human & Car (1:1 3D Scale)](https://playsizecomparison.com/guides/moose-size-comparison-to-human-and-car)
- [Titanoboa Prehistoric Snake Size Comparison](https://playsizecomparison.com/guides/titanoboa-size-comparison-prehistoric-snake)

## License

Code released under the [MIT License](LICENSE); factual metric measurements in `data/scale-247.json` are dedicated to the public domain (CC0 1.0).
