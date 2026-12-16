# Practice Room Floor Plan — Clean 2D Base

Files:
- practice_room_floorplan_clean_2d.png: cleaned, perspective-corrected raster base.
- practice_room_floorplan_clean_2d.svg: portable SVG wrapper embedding the PNG, with an empty
  `room-hit-areas` group reserved for future verified clickable room polygons.

Processing:
- Cropped to the building plan from the user-provided photograph.
- Corrected the photographed perspective.
- Removed the red evacuation route and current-location marker.
- Excluded the poster text, legend and scale bar.
- No room numbers or room geometry were invented.

Important limitation:
The SVG is currently raster-backed, not a fully hand-traced CAD/vector drawing.
The next step is to compare it with the original plan and trace individual room boundaries,
corridors, stairs and elevators into real SVG paths/polygons. Room numbers can be added after
the physical survey list is provided.
