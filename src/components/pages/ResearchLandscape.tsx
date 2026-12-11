import type { CSSProperties } from 'react';
import type { ResearchPageConfig } from '@/types/page';
import type { Publication } from '@/types/publication';
import styles from './ResearchPage.module.css';

type LandscapeConfig = NonNullable<ResearchPageConfig['landscape']>;

// Positions express overlapping interests, not quantitative distances or chronology.
const REGIONS = {
  foundation: {
    tone: 'var(--accent)',
    path: 'M62 118 Q130 72 235 82 Q330 80 420 120 Q460 145 465 210 Q425 280 330 292 L160 300 Q90 275 60 225 Q45 170 62 118 Z',
  },
  'human-video': {
    tone: '#829ab3',
    path: 'M190 235 Q290 202 420 215 Q520 215 570 260 Q615 320 555 363 Q450 404 295 390 L180 365 Q115 335 125 285 Q142 250 190 235 Z',
  },
  humanoid: {
    tone: '#849b88',
    path: 'M535 98 Q625 48 730 75 L870 91 Q954 140 925 225 Q893 313 792 332 Q685 337 615 277 L535 210 Q500 156 535 98 Z',
  },
  dexterity: {
    tone: 'var(--hl-edge)',
    path: 'M428 277 Q495 232 617 245 L755 240 Q844 256 857 321 Q830 384 716 387 L532 382 Q435 371 411 326 Q400 300 428 277 Z',
  },
  collaboration: {
    tone: '#a1a487',
    path: 'M767 117 Q816 97 890 133 Q945 165 910 232 Q874 268 796 248 Q745 219 755 167 Q757 141 767 117 Z',
  },
};

export default function ResearchLandscape({ config, publications }: {
  config: LandscapeConfig;
  publications: Publication[];
}) {
  const papersById = new Map(publications.map((paper) => [paper.id, paper]));

  return (
    <section className={styles.landscape} aria-labelledby="research-areas-title">
      <h2 id="research-areas-title" className="sr-only">{config.title}</h2>
      <div className={styles.landscapeViewport} tabIndex={0} role="region" aria-label={config.title}>
        <svg className={styles.landscapeMap} viewBox="0 0 1000 440" role="group" aria-labelledby="research-areas-svg-title" aria-describedby="research-areas-description">
          <title id="research-areas-svg-title">{config.title}</title>
          <desc id="research-areas-description">{config.description}</desc>
          {config.regions.map((region) => (
            <path key={region.id} className={styles.areaShape} d={REGIONS[region.id].path}
              style={{ '--area-tone': REGIONS[region.id].tone } as CSSProperties} />
          ))}
          {config.regions.map((region) => (
            <path key={region.id} className={styles.areaOutline} d={REGIONS[region.id].path}
              style={{ '--area-tone': REGIONS[region.id].tone } as CSSProperties} aria-hidden="true" />
          ))}
          {config.regions.map((region) => (
            <text key={region.id} x={region.x} y={region.y} className={styles.areaLabel}
              style={{ '--area-tone': REGIONS[region.id].tone } as CSSProperties}>
              {region.label}
            </text>
          ))}
          {config.papers.map((node) => {
            const paper = papersById.get(node.id);
            if (!paper) return null;
            return (
              <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
                <a href={`/publications/#${paper.id}`} className={styles.areaPaper} aria-label={paper.title}>
                  <title>{paper.title}</title>
                  <circle r="23" className={styles.areaHitTarget} />
                  <circle r="16" className={styles.areaFocusRing} />
                  <circle r="6.5" className={styles.areaDot} />
                  <text y="28" textAnchor="middle" className={styles.areaPaperLabel}>{paper.title.split(':')[0]}</text>
                </a>
              </g>
            );
          })}
          <g transform={`translate(${config.current.x} ${config.current.y})`}>
            <circle r="7" className={styles.areaCurrentDot} />
            <text y="28" textAnchor="middle" className={styles.areaPaperLabel}>{config.current.label}</text>
            <text y="48" textAnchor="middle" className={styles.areaCurrentNote}>{config.current.note}</text>
          </g>
        </svg>
      </div>
    </section>
  );
}
