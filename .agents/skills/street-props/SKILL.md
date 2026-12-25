---
name: street-props
description: Populate Akihabara streets with instanced crossings, guard rails, utility poles, sagging overhead cables, vending machines, street lamps, and vehicles.
---
# Street Props Workflow
1. Place instanced CC0 props (`street_lamp_02`, `CoffeeCart_01`, `WoodenChair_01`, `Lantern_01`, vending machines, guard rails) snapped strictly to sidewalk/road Z height (no floating/clipping).
2. Add Chuo-dori pedestrian crosswalks, white lane markings, stop bars, and traffic signal gantries.
3. Run Bezier curve overhead utility cables (`bevel_depth = 0.015–0.025`) between instanced utility poles.
4. Keep repeated props as linked mesh instances in `04_Street_Props` for responsive viewport performance.
