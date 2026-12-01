"""Import a self-contained Google My Maps KML/KMZ into editable Markdown."""
import argparse
import hashlib
import json
from pathlib import Path
import re
from xml.etree import ElementTree as ET
from zipfile import ZipFile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('source', type=Path)
parser.add_argument('--output', type=Path, default=Path('content/life/wandering.md'))
args = parser.parse_args()
if args.source.suffix.lower() == '.kmz':
    with ZipFile(args.source) as archive:
        kmls = [name for name in archive.namelist() if name.lower().endswith('.kml')]
        if not kmls:
            parser.error('KMZ contains no KML document.')
        raw = archive.read('doc.kml' if 'doc.kml' in kmls else kmls[0])
else:
    raw = args.source.read_bytes()
root = ET.fromstring(raw)
places, seen = [], set()
for marker in root.findall('.//{*}Placemark'):
    name = (marker.findtext('{*}name') or '').strip()
    for coordinates in marker.findall('.//{*}Point/{*}coordinates'):
        values = (coordinates.text or '').strip().split(',')
        longitude, latitude = map(float, values[:2])
        if not name or abs(longitude) > 180 or abs(latitude) > 90:
            parser.error(f'Invalid place: {name!r}')
        key = (name, latitude, longitude)
        if key in seen:
            continue
        seen.add(key)
        identity = hashlib.sha256(json.dumps(key).encode()).hexdigest()[:12]
        places.append(dict(id='place-' + identity, name=name, latitude=latitude, longitude=longitude))
if not places:
    parser.error('No point coordinates found. Re-export with the Network Link option disabled.')

body = "I love traveling and exploring new places. Here are some of the places I've visited."
if args.output.exists():
    old = args.output.read_text()
    match = re.match(r'^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)', old)
    if match and old[match.end():].strip():
        body = old[match.end():].strip()
lines = ['---', '# 地图地点来自 My Maps 导出；可在这里编辑名称、坐标和区域。', 'title: Wandering', 'map:', '  places:']
for place in places:
    lines.extend([f"    - id: {place['id']}",
                  '      name: ' + json.dumps(place['name'], ensure_ascii=False),
                  f"      latitude: {place['latitude']}",
                  f"      longitude: {place['longitude']}"])
lines.extend(['---', '', body, ''])
args.output.parent.mkdir(parents=True, exist_ok=True)
args.output.write_text('\n'.join(lines))
print(f'Imported {len(places)} places into {args.output}.')
