'use client';

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowPathIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import { geoGraticule10, geoNaturalEarth1, geoPath, type GeoPermissibleObjects } from 'd3-geo';
import world from '@/data/world-map.json';
import type { TravelPlace } from '@/types/page';

type View = { longitude: number; focusLatitude: number; zoom: number };
type Contact = { x: number; y: number };
type Gesture = { view: View; point: Contact; distance: number; axis?: 'horizontal' | 'vertical' };
const INITIAL: View = { longitude: 0, focusLatitude: 0, zoom: 1 };
const GRATICULE = geoGraticule10();
const globeProjection = () => geoNaturalEarth1().precision(.5);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const wrapLongitude = (value: number) => ((value + 180) % 360 + 360) % 360 - 180;
const distance = (points: Contact[]) => points.length < 2 ? 0 : Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);

export default function WanderingMap({ places }: { places: TravelPlace[] }) {
    const [view, setView] = useState<View>(INITIAL);
    const [selectedId, setSelectedId] = useState('');
    const [hoveredId, setHoveredId] = useState('');
    const [size, setSize] = useState({ width: 1000, height: 570 });
    const [dragging, setDragging] = useState(false);
    const svgRef = useRef<SVGSVGElement>(null);
    const contacts = useRef(new Map<number, Contact>());
    const gesture = useRef<Gesture | null>(null);
    const moved = useRef(false);
    const currentView = useRef(view);
    const pendingView = useRef<View | null>(null);
    const frame = useRef<number | null>(null);
    const uid = useId().replace(/:/g, '');
    const selectId = `${uid}-place`;
    const helpId = `${uid}-help`;
    currentView.current = view;

    const baseProjection = useMemo(() => globeProjection()
        .fitExtent([[18, 18], [size.width - 18, size.height - 42]], { type: 'Sphere' }), [size]);
    const projection = useMemo(() => globeProjection()
        .scale(baseProjection.scale() * view.zoom).translate(baseProjection.translate())
        .center([0, view.focusLatitude]).rotate([-view.longitude, 0, 0]), [baseProjection, view]);
    const outline = useMemo(() => geoPath(baseProjection).digits(2)({ type: 'Sphere' }) || '', [baseProjection]);
    const paths = useMemo(() => {
        const path = geoPath(projection).digits(2);
        return { land: path(world as unknown as GeoPermissibleObjects) || '', grid: path(GRATICULE) || '' };
    }, [projection]);
    const visible = places.map((place) => {
            const point = projection([place.longitude, place.latitude])!;
            return { ...place, point };
        })
        .filter(({ point: [x, y] }) => x > 0 && x < size.width && y > 0 && y < size.height)
        .sort((a, b) => Number(a.id === selectedId) - Number(b.id === selectedId));
    const selected = places.find((place) => place.id === selectedId);
    const label = visible.find((place) => place.id === (hoveredId || selectedId));

    useEffect(() => {
        const element = svgRef.current;
        if (!element) return;
        const measure = () => {
            const rect = element.getBoundingClientRect();
            if (rect.width && rect.height) setSize({ width: rect.width, height: rect.height });
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(element);
        const wheel = (event: WheelEvent) => {
            event.preventDefault();
            const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1);
            setView((previous) => {
                const nextZoom = clamp(previous.zoom * Math.exp(-delta * .002), 1, 6);
                return { ...previous, zoom: nextZoom };
            });
        };
        element.addEventListener('wheel', wheel, { passive: false });
        return () => {
            observer.disconnect();
            element.removeEventListener('wheel', wheel);
            if (frame.current !== null) cancelAnimationFrame(frame.current);
        };
    }, []);

    function updateView(next: View) {
        pendingView.current = next;
        currentView.current = next;
        if (frame.current !== null) return;
        frame.current = requestAnimationFrame(() => {
            frame.current = null;
            if (pendingView.current) setView(pendingView.current);
            pendingView.current = null;
        });
    }
    function choosePlace(id: string) {
        const place = places.find((item) => item.id === id);
        setSelectedId(place?.id || '');
        setHoveredId('');
        const nextZoom = Math.max(3, currentView.current.zoom);
        if (!place) { setView(INITIAL); return; }
        setView({ longitude: place.longitude, focusLatitude: place.latitude, zoom: nextZoom });
    }
    function reset() { setSelectedId(''); setHoveredId(''); setView(INITIAL); }
    function scaled(previous: View, factor: number): View {
        const nextZoom = clamp(previous.zoom * factor, 1, 6);
        return { ...previous, zoom: nextZoom };
    }
    function zoom(factor: number) { setView((previous) => scaled(previous, factor)); }
    function beginGesture(points: Contact[]): Gesture | null {
        if (!points.length) return null;
        const snapshot = currentView.current;
        return { view: snapshot, point: points[0], distance: distance(points) };
    }
    function startDrag(event: PointerEvent<SVGSVGElement>) {
        if (event.button !== 0) return;
        contacts.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
        const points = [...contacts.current.values()];
        gesture.current = beginGesture(points);
        moved.current = false;
        event.currentTarget.setPointerCapture(event.pointerId);
    }
    function moveDrag(event: PointerEvent<SVGSVGElement>) {
        if (!contacts.current.has(event.pointerId) || !gesture.current) return;
        contacts.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
        const start = gesture.current, points = [...contacts.current.values()];
        const dx = points[0].x - start.point.x, dy = points[0].y - start.point.y;
        if (Math.hypot(dx, dy) > 3 || points.length > 1) moved.current = true;
        if (!start.axis && Math.hypot(dx, dy) > 3) start.axis = Math.abs(dx) >= Math.abs(dy) ? 'horizontal' : 'vertical';
        if (start.axis === 'horizontal' || points.length > 1) { setDragging(true); setHoveredId(''); }
        if (points.length > 1 && start.distance > 0) {
            updateView(scaled(start.view, distance(points) / start.distance));
        } else {
            if (start.axis !== 'horizontal') return;
            const reference = globeProjection().scale(baseProjection.scale() * start.view.zoom).center([0, start.view.focusLatitude]);
            const pixelsPerDegree = reference([1, 0])![0] - reference([0, 0])![0];
            updateView({ ...start.view, longitude: wrapLongitude(start.view.longitude - dx / pixelsPerDegree) });
        }
    }
    function endDrag(event: PointerEvent<SVGSVGElement>) {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        contacts.current.delete(event.pointerId);
        const points = [...contacts.current.values()];
        gesture.current = beginGesture(points);
        if (!points.length) setDragging(false);
    }
    function panWithKeyboard(event: KeyboardEvent<SVGSVGElement>) {
        if (event.target !== event.currentTarget) return;
        const directions: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };
        const direction = directions[event.key];
        if (direction) {
            event.preventDefault();
            setView((previous) => ({ ...previous, longitude: wrapLongitude(previous.longitude - direction * 12 / previous.zoom) }));
        } else if (event.key === '+' || event.key === '=' || event.key === '-') {
            event.preventDefault(); zoom(event.key === '-' ? .75 : 1.33);
        } else if (event.key === 'Home') { event.preventDefault(); reset(); }
    }

    return <figure className="nb-wandering-map">
        <div className="nb-map-surface">
            <div className={`nb-map-canvas${dragging ? ' is-dragging' : ''}`}>
                <svg ref={svgRef} viewBox={`0 0 ${size.width} ${size.height}`} role="group" aria-label="Interactive world map of places I have visited" aria-describedby={helpId} tabIndex={0}
                    data-longitude={view.longitude.toFixed(3)} data-focus-latitude={view.focusLatitude.toFixed(3)} data-zoom={view.zoom.toFixed(3)}
                    onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onKeyDown={panWithKeyboard}
                    onClick={(event) => {
                        if (moved.current) return;
                        const rect = event.currentTarget.getBoundingClientRect();
                        const x = event.clientX - rect.left, y = event.clientY - rect.top;
                        const nearest = visible.map((place) => ({ place, distance: Math.hypot(place.point[0] - x, place.point[1] - y) }))
                            .sort((a, b) => a.distance - b.distance)[0];
                        if (nearest && nearest.distance < 20) choosePlace(nearest.place.id);
                    }}>
                    <defs><clipPath id={`${uid}-map-window`}><path d={outline} /></clipPath></defs>
                    <path d={outline} className="nb-map-paper" aria-hidden="true" pointerEvents="none" />
                    <g aria-hidden="true" pointerEvents="none" clipPath={`url(#${uid}-map-window)`}>
                        <path d={paths.grid} className="nb-map-graticule" vectorEffect="non-scaling-stroke" />
                        <path d={paths.land} className="nb-map-country" vectorEffect="non-scaling-stroke" />
                    </g>
                    <path d={outline} className="nb-map-sphere-edge" aria-hidden="true" pointerEvents="none" />
                    <g clipPath={`url(#${uid}-map-window)`}>{visible.map((place) => <g key={place.id} className={`nb-map-marker${place.id === selectedId ? ' is-selected' : ''}`} transform={`translate(${place.point[0]},${place.point[1]})`}
                        role="button" tabIndex={0} aria-label={`Show ${place.name}`} aria-pressed={place.id === selectedId}
                        onPointerEnter={() => { if (!dragging) setHoveredId(place.id); }} onPointerLeave={() => setHoveredId('')}
                        onFocus={() => setHoveredId(place.id)} onBlur={() => setHoveredId('')}
                        onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choosePlace(place.id); } }}>
                        <title>{place.name}</title>
                        <circle r="9" className="nb-map-pin-ring" /><circle r="4" className="nb-map-pin" />
                    </g>)}</g>
                    {label && <g className="nb-map-label" pointerEvents="none" transform={`translate(${clamp(label.point[0], 80, size.width - 80)},${Math.max(32, label.point[1] - 22)})`} aria-hidden="true">
                        <rect x={-(label.name.length * 7.5 + 24) / 2} y="-28" width={label.name.length * 7.5 + 24} height="30" rx="3" />
                        <text textAnchor="middle" y="-8">{label.name}</text>
                    </g>}
                </svg>
                <p className="nb-map-hint" aria-hidden="true">Drag left or right <span>·</span> Scroll or pinch to zoom</p>
            </div>
            <div className="nb-map-toolbar">
                <div className="nb-map-picker">
                    <label className="sr-only" htmlFor={selectId}>Choose a visited place</label>
                    <select id={selectId} value={selectedId} onChange={(event) => choosePlace(event.target.value)} disabled={!places.length}>
                        <option value="">Explore a place</option>
                        {places.map((place) => <option key={place.id} value={place.id}>{place.name}</option>)}
                    </select>
                </div>
                <div className="nb-map-zoom" role="group" aria-label="Map zoom controls">
                    <button type="button" aria-label="Zoom out" disabled={view.zoom <= 1} onClick={() => zoom(.75)}><MinusIcon aria-hidden="true" /></button>
                    <button type="button" aria-label="Zoom in" disabled={view.zoom >= 6} onClick={() => zoom(1.33)}><PlusIcon aria-hidden="true" /></button>
                    <button type="button" aria-label="Reset map view" onClick={reset}><ArrowPathIcon aria-hidden="true" /></button>
                </div>
            </div>
        </div>
        <span className="sr-only" aria-live="polite">{selected ? `${selected.name}${selected.region ? ` · ${selected.region}` : ''}` : ''}</span>
        <p id={helpId} className="sr-only">Drag left or right to rotate the unfolded world map. Vertical dragging does not change the map. Scroll, pinch, or use the zoom buttons to zoom. Click a marker or choose a visited place to locate it. Keyboard: left and right arrows rotate, plus and minus zoom, Home resets.</p>
        {!places.length && <p className="nb-map-empty">No places to show yet.</p>}
    </figure>;
}
