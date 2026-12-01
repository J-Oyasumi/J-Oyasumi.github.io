# Wandering map data

- Basemap: Natural Earth, 1:110m admin-0 countries, [source GeoJSON](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson). Natural Earth data is [public domain](https://www.naturalearthdata.com/about/terms-of-use/).
- Projection: D3 Natural Earth 1, restoring the unfolded world-map presentation. Only horizontal dragging changes longitude; geographic latitude and roll rotations are always zero. Vertical dragging has no effect on the map. Selecting a place uses a camera-center offset without tilting geographic geometry. The outline stays fixed, the figure remains capped at 900px, and the visible count/source footer remains removed.
- `world-map.json` stores geographic polygon geometry for 177 countries, rounded to 0.001 degrees. Personal place coordinates are retained exactly. There are no raster assets or runtime requests for map tiles.
- Personal locations: 26 point placemarks from Han Jiang's supplied `Places I've visited (1).kml`, imported without changes to names or coordinates. Region labels reflect these specific locations: China (12), Japan (11), USA (2), UAE (1). The source file stays outside the repository.
- Editable text and places: `content/life/wandering.md`. No routes or visit dates are inferred from the order of places.

To regenerate the basemap, download the linked GeoJSON and run:

```bash
node scripts/build-world-map.mjs /path/to/ne_110m_admin_0_countries.geojson
```

The country polygons use D3's winding convention. The map uses the site's existing paper, neutral ink, and yellow selection tokens, without lighting, shadows, or a surrounding frame. No generated or photographic assets are used. Source credits are retained in this document; the visible place-count and source caption were removed at the user's request.
