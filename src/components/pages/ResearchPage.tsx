'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PixelAvatar from '@/components/home/PixelAvatar';
import { NotebookMarkdown } from '@/components/ui/NotebookMarkdown';
import type { ResearchPageConfig } from '@/types/page';
import type { Publication } from '@/types/publication';
import styles from './ResearchPage.module.css';

function Monster({ variant }: { variant: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M5 20h14v2H5z" fill="var(--quest-shadow)" />
      <path d="M4 10h2V7h3V5h6v2h3v3h2v9h-3v2h-3v-2h-4v2H7v-2H4z" fill="var(--quest-monster)" />
      <path d="M7 11h3v4H7zM14 11h3v4h-3z" fill="var(--background)" />
      <path d="M8 12h2v2H8zM14 12h2v2h-2zM10 17h4v1h-4z" fill="var(--foreground)" />
      {variant % 3 === 0 && <path d="M3 5h3v5H3zM18 5h3v5h-3z" fill="var(--quest-monster)" />}
      {variant % 3 === 1 && <path d="M11 1h2v4h-2zM8 1h8v2H8zM2 14h2v3H2zM20 14h2v3h-2z" fill="var(--quest-monster)" />}
      {variant % 3 === 2 && <path d="M6 4h3v3H6zM15 4h3v3h-3zM10 9h4v2h-4z" fill="var(--hl-edge)" />}
    </svg>
  );
}

function Goal() {
  return (
    <svg viewBox="0 0 40 44" fill="none" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M6 39h28v3H6zM10 21h20v18H10zM8 17h6v5H8zM17 17h6v5h-6zM26 17h6v5h-6z" fill="var(--neutral-400)" />
      <path d="M13 23h14v16H13z" fill="var(--neutral-300)" />
      <path d="M17 30h6v9h-6zM16 24h3v4h-3zM22 24h3v4h-3z" fill="var(--background)" />
      <path d="M19 3h2v14h-2zM21 3h13v8H21zM21 11h8v2h-8z" fill="var(--hl-edge)" />
      <path d="M3 10h2v2H3zM34 22h2v2h-2zM7 2h2v2H7z" fill="var(--hl-edge)" />
    </svg>
  );
}

// Ordered by the author's research journey; links express evolving interests.
const CURRENT = { x: 66, y: 76 };
const GOAL = { x: 30, y: 76 };
const pointFor = (index: number, count: number) => ({ x: count > 1 ? 8 + index * 80 / (count - 1) : 48, y: 32 });
const connect = (from: { x: number; y: number }, to: { x: number; y: number }) =>
  from.y === to.y ? `M ${from.x * 10} ${from.y * 5.6} H ${to.x * 10}`
    : `M ${from.x * 10} ${from.y * 5.6} H 940 V ${to.y * 5.6} H ${to.x * 10}`;

export default function ResearchPage({ config, publications }: {
  config: ResearchPageConfig;
  publications: Publication[];
}) {
  const count = config.threads.length;
  const initial = 0;
  const [active, setActive] = useState(initial);
  const viewport = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const isCurrent = active === count;
  const isGoal = active === count + 1;
  const thread = config.threads[active];
  const player = isGoal ? { x: GOAL.x - 6, y: GOAL.y } : isCurrent ? { x: CURRENT.x - 6, y: CURRENT.y } : pointFor(active, count);
  const points = config.threads.map((_, index) => pointFor(index, count));
  const routePoints = [...points, CURRENT, GOAL];
  const papersById = new Map(publications.map((paper) => [paper.id, paper]));

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({ left: player.x / 100 * element.scrollWidth - element.clientWidth / 2, behavior: reduced ? 'instant' : 'smooth' });
  }, [player.x]);

  function choose(index: number, focus = false) {
    setActive(index);
    if (focus) tabs.current[index]?.focus({ preventScroll: true });
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const next = event.key === 'ArrowRight' ? Math.min(active + 1, count + 1)
      : event.key === 'ArrowLeft' ? Math.max(active - 1, 0)
        : event.key === 'Home' ? 0 : event.key === 'End' ? count + 1 : null;
    if (next === null) return;
    event.preventDefault();
    choose(next, true);
  }

  return (
    <article className={styles.research} aria-labelledby="research-title">
      <header className={styles.intro}>
        <h1 id="research-title" className={styles.headline}>{config.headline}</h1>
        {config.description && <div className={styles.prose}><NotebookMarkdown>{config.description}</NotebookMarkdown></div>}
      </header>

      <section className={styles.world} aria-labelledby="research-world-title">
        <header className={styles.worldHeading}>
          <h2 id="research-world-title">{config.roadmap_title}</h2>
        </header>
        <div ref={viewport} className={styles.mapViewport}>
          <div className={styles.map}>
            <svg className={styles.terrain} viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
              <g fill="var(--quest-land)">
                {points.map((point, index) => <path key={index} d={`M ${point.x * 10 - 90} ${point.y * 5.6 - 20} h 35 v -18 h 110 v 18 h 35 v 82 h -180 z`} />)}
                <path d="M220 390h160v88H220zM570 390h180v88H570z" />
              </g>
              <g fill="var(--quest-grass)">
                <path d="M43 245h4v-8h4v8h4v4H43zM196 278h4v-8h4v8h4v4h-12zM384 229h4v-8h4v8h4v4h-12zM560 290h4v-8h4v8h4v4h-12zM724 225h4v-8h4v8h4v4h-12zM924 296h4v-8h4v8h4v4h-12z" />
                <path d="M209 89h4v-8h4v8h4v4h-12zM573 84h4v-8h4v8h4v4h-12zM745 144h4v-8h4v8h4v4h-12z" />
              </g>
              {routePoints.slice(0, -1).map((point, index) => <g key={index} data-roadmap-link={index}>
                <path d={connect(point, routePoints[index + 1])} fill="none" stroke={index >= count - 1 ? 'var(--hl-edge)' : 'var(--quest-path-edge)'} strokeWidth="14" strokeDasharray={index >= count ? '5 6' : undefined} />
                <path d={connect(point, routePoints[index + 1])} fill="none" stroke="var(--quest-path)" strokeWidth="8" />
                <path d={connect(point, routePoints[index + 1])} fill="none" stroke="var(--quest-path-edge)" strokeWidth="2" strokeDasharray="3 11" />
              </g>)}
            </svg>

            <div className={styles.stages} role="tablist" aria-label={config.game.map_label} onKeyDown={navigate}>
              {config.threads.map((quest, index) => (
                <button key={quest.id} ref={(element) => { tabs.current[index] = element; }} type="button" role="tab"
                  id={`quest-tab-${quest.id}`} aria-controls="quest-details" aria-selected={active === index}
                  tabIndex={active === index ? 0 : -1} onClick={() => choose(index)}
                  className={styles.stage} style={{ left: `${points[index].x}%`, top: `${points[index].y}%` }}>
                  <span className={styles.monster} data-active={active === index} aria-hidden="true"><Monster variant={index} /></span>
                  <span className={styles.platform} aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span></span>
                  <span className={styles.stageLabel}>{quest.papers.map((id) => papersById.get(id)?.title.split(':')[0]).join(' / ')}</span>
                  <span className={styles.stageTopic}>{quest.obstacle}</span>
                </button>
              ))}
              <button ref={(element) => { tabs.current[count] = element; }} type="button" role="tab" id="quest-tab-current"
                aria-controls="quest-details" aria-selected={isCurrent} tabIndex={isCurrent ? 0 : -1} onClick={() => choose(count)}
                className={`${styles.stage} ${styles.currentStage}`} style={{ left: `${CURRENT.x}%`, top: `${CURRENT.y}%` }}>
                <span className={styles.currentFlag}>{config.current.label}</span>
                <span className={styles.currentBadge}><Image src={config.current.logo} alt="" width={40} height={40} /></span>
                <span className={styles.stageLabel}>{config.current.node_title}</span>
                <span className={styles.stageTopic}>{config.current.node_note}</span>
              </button>
              <button ref={(element) => { tabs.current[count + 1] = element; }} type="button" role="tab" id="quest-tab-goal"
                aria-controls="quest-details" aria-selected={isGoal} tabIndex={isGoal ? 0 : -1} onClick={() => choose(count + 1)}
                className={`${styles.stage} ${styles.goal}`} style={{ left: `${GOAL.x}%`, top: `${GOAL.y}%` }}>
                <span className={styles.goalArt}><Goal /></span>
                <span className={styles.stageLabel}>{config.vision.title}</span>
                <span className={styles.stageTopic}>{config.game.goal_label}</span>
              </button>
            </div>
            <div className={styles.player} style={{ '--player-x': `${player.x}%`, '--player-y': `${player.y}%` } as CSSProperties}>
              <PixelAvatar />
            </div>
          </div>
        </div>
        <div className={styles.mapFooter}><span>{config.game.hint}</span><span className={styles.mobileHint}>{config.game.mobile_hint}</span></div>

        <section id="quest-details" role="tabpanel" tabIndex={0} aria-labelledby={isGoal ? 'quest-tab-goal' : isCurrent ? 'quest-tab-current' : `quest-tab-${thread.id}`} className={styles.details}>
          <div className={styles.questHeader}>
            <span className={styles.questNumber} aria-hidden="true">{isGoal ? '∞' : isCurrent ? '✦' : String(active + 1).padStart(2, '0')}</span>
            <div><p className={styles.eyebrow}>{isGoal ? config.game.goal_label : isCurrent ? config.current.label : thread.focus || config.game.direction_label}</p>
              <h3>{isGoal ? config.vision.title : isCurrent ? config.current.node_title : thread.title}</h3></div>
          </div>
          {isGoal ? (
            <div className={styles.prose}><NotebookMarkdown>{config.vision.description}</NotebookMarkdown></div>
          ) : isCurrent ? <div className={styles.prose}><NotebookMarkdown>{config.current.description}</NotebookMarkdown></div> : (
            <>
            <p className={styles.motivation}>{thread.motivation}</p>
            <div className={styles.prose}><NotebookMarkdown>{thread.description}</NotebookMarkdown></div>
            <div className={styles.detailFooter}>
                {thread.papers.map((id) => { const paper = papersById.get(id); return paper && <Link key={id} className="nb-link" href={`/publications/#${id}`}>{config.game.paper_label} · {paper.title.split(':')[0]} ↗</Link>; })}
              <p className={styles.bridge}><span>{config.game.next_question_label} →</span> {thread.next_question}</p>
            </div>
            </>
          )}
        </section>
        <nav className={styles.controls} aria-label={config.game.map_label}>
          {config.threads.map((direction, index) => <button key={direction.id} type="button" aria-pressed={active === index} onClick={() => choose(index)}>{direction.papers.map((id) => papersById.get(id)?.title.split(':')[0]).join(' / ')}</button>)}
          <button type="button" aria-pressed={isCurrent} onClick={() => choose(count)}>{config.current.label}</button>
          <button type="button" aria-pressed={isGoal} onClick={() => choose(count + 1)}>{config.vision.title}</button>
        </nav>
      </section>

    </article>
  );
}
