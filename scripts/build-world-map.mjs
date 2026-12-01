import fs from 'node:fs';
import { geoArea } from 'd3-geo';

const source = process.argv[2];
if (!source) throw new Error('Usage: node scripts/build-world-map.mjs source.geojson');
const data = JSON.parse(fs.readFileSync(source, 'utf8'));
function orient(feature) {
  if (geoArea(feature) <= Math.PI * 2) return feature;
  const coordinates = feature.geometry.coordinates;
  if (feature.geometry.type === 'Polygon') coordinates.forEach(ring => ring.reverse());
  if (feature.geometry.type === 'MultiPolygon') coordinates.forEach(polygon => polygon.forEach(ring => ring.reverse()));
  return feature;
}
const result = {
  type: 'FeatureCollection',
  features: data.features.map(orient).map((feature, index) => ({
    type: 'Feature',
    id: `${feature.properties.ADM0_A3 || 'country'}-${index}`,
    properties: {},
    geometry: feature.geometry,
  })),
};
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/world-map.json', JSON.stringify(result, (_key, value) => typeof value === 'number' ? Math.round(value * 1000) / 1000 : value));
console.log(`Generated ${result.features.length} geographic country shapes from Natural Earth.`);
