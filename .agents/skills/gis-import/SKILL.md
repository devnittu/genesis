---
name: gis-import
description: Import real-world Project PLATEAU Chiyoda Ward (13101) buildings/terrain and OpenStreetMap Overpass roads/rail at 1 Blender unit = 1 meter centered on Akihabara Station Electric Town Exit.
---
# GIS Import Workflow (Akihabara 500×500 m)
1. Center origin `(0, 0, 0)` at `35.6984° N, 139.7731° E` (Akihabara Station Electric Town Exit), metric scale `1.0` (`1 unit = 1 m`), extent `[-250, +250]` m in X and Y.
2. Convert lat/lon to local meters using `dx = (lon - lon0) * 111320 * cos(lat0)`, `dy = (lat - lat0) * 110540`.
3. Import Project PLATEAU `13101` CityGML/OBJ/FBX buildings & DEM terrain into `01_PLATEAU_Buildings` and `01_Terrain`.
4. Query OpenStreetMap Overpass API for `highway` (Chuo-dori, side streets, crosswalks) and `railway` (Yamanote/Keihin-Tohoku/Sobu viaducts & Akihabara Station), projecting splines onto terrain into `02_OSM_Roads_Rail`.
5. Verify footprint alignment against OSM roads before modeling facades.
