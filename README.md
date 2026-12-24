# Ahnaf Sahriar: portfolio

Live site: https://ahnaf-sahriar.github.io

A personal portfolio built around an interactive 3D map of Sylhet Division, Bangladesh. The terrain is drawn in the browser from real elevation, surface temperature, tree canopy and land cover data.

- `index.html`: main portfolio
- `academic.html`: plain academic profile
- `assets/terrain.js`: the 3D map

## Run it locally

```
python -m http.server 8765
```

Then open http://localhost:8765. The 3D map does not load if the file is opened directly.

## Data and software

- Elevation: Copernicus DEM
- Surface temperature: Landsat 8, courtesy of the U.S. Geological Survey
- Land cover: Google Dynamic World V1 (CC BY 4.0), produced for the Dynamic World Project by Google in partnership with National Geographic Society and the World Resources Institute
- Satellite image: contains modified Copernicus Sentinel-2 data, 2025 and 2026
- Tree canopy: Meta and World Resources Institute canopy height map
- Boundaries: Bangladesh Bureau of Statistics administrative boundaries, 2020
- 3D rendering: Three.js (MIT licence)

Text, images and design are by Ahnaf Sahriar. Please ask before reusing them.
