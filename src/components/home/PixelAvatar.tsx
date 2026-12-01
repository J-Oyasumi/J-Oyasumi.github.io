'use client';

import { useEffect, useState } from 'react';
import styles from './PixelAvatar.module.css';

/** Original 32 × 40 pixel character, drawn on an integer grid for crisp scaling. */
export default function PixelAvatar() {
  const [greeting, setGreeting] = useState(false);
  const [wave, setWave] = useState(0);
  useEffect(() => {
    if (!greeting) return;
    const timer = window.setTimeout(() => setGreeting(false), 1800);
    return () => window.clearTimeout(timer);
  }, [greeting, wave]);

  return (
    <button
      type="button"
      className={`${styles.avatar} ${greeting ? styles.greeting : ''}`}
      onClick={() => { setGreeting(true); setWave((value) => value + 1); }}
      aria-label="Say hi to pixel Han"
      title="Say hi!"
    >
      <span className={styles.bubble} aria-hidden="true">Hi!</span>
      <svg viewBox="0 0 32 40" fill="none" shapeRendering="crispEdges" aria-hidden="true">
        <path d="M5 38h22v1H5zM8 37h16v1H8z" fill="#262D35" opacity=".22" />
        <g className={styles.character}>
          {/* Trousers and shoes */}
          <path d="M9 29h15v5h-1v3h-6v-4h-2v4H8v-4h1z" fill="#20252D" />
          <path d="M11 31h4v3h-4zM18 31h4v3h-4z" fill="#495567" />
          <path d="M8 36h7v2H7v-1h1zM17 36h6v1h2v1h-8z" fill="#191E26" />
          <path d="M8 37h7v1H8zM18 37h7v1h-7z" fill="#D6D5CA" />
          {/* Raised right hand: pivoting in discrete steps */}
          <g key={wave} className={styles.arm}>
            <path d="M23 21h3v-3h1v-2h1v-2h2v1h1v5h-1v3h-2v4h-5z" fill="#20252D" />
            <path d="M24 22h3v-3h2v3h-1v3h-4z" fill="#A2ADB1" />
            <path d="M28 15h1v1h1v3h-3v-2h1z" fill="#E8B78E" />
            <path d="M27 18h3v1h-3z" fill="#C48C6F" />
          </g>
          {/* Hoodie silhouette, pocket and drawstrings */}
          <path d="M11 20h10v1h3v2h1v7h-1v2H9v-1H7v-8h2v-2h2z" fill="#20252D" />
          <path d="M11 21h10v1h2v2h1v6H9v-1H8v-5h2v-2h1z" fill="#A2ADB1" />
          <path d="M12 21h8v2h-2v2h-3v-2h-3z" fill="#DDE0D8" />
          <path d="M14 23h1v4h-1zM19 23h1v4h-1z" fill="#F2EDE0" />
          <path d="M12 28h9v2h-9zM10 30h13v1H10z" fill="#7A8995" />
          {/* Hair, ears and face */}
          <path d="M12 3h8v1h3v2h2v4h1v7h-2v3h-2v2h-9v-1h-2v-2H9v-2H7v-5h1V7h2V5h2z" fill="#20252D" />
          <path d="M10 9h13v4h1v4h-1v2h-2v2h-7v-1h-2v-2h-2v-2H9v-3h1z" fill="#E8B78E" />
          <path d="M9 14h2v3H9zM23 14h2v3h-2z" fill="#D39E7F" />
          <path d="M11 7h3V5h6v1h2v2h2v4h-2V9h-2v2h-2V9h-2v1h-3v1h-2v2H9V9h2z" fill="#24262C" />
          <path d="M12 6h3V5h5v1h2v1h-7v1h-3zM10 8h2v1h-2z" fill="#303038" />
          {/* Squared-off round spectacles */}
          <path d="M11 12h4v1h3v-1h4v1h1v3h-1v1h-4v-1h-1v-2h-1v2h-1v1h-4v-1h-1v-3h1zm0 1v3h4v-3zm7 0v3h4v-3z" fill="#59616A" fillRule="evenodd" />
          <g className={styles.eyes} fill="#262B32">
            <path d="M13 13h1v2h-1zM19 13h1v2h-1z" />
          </g>
          <path d="M12 17h2v1h-2zM20 17h2v1h-2z" fill="#E5A192" />
          <path d="M16 19h2v1h-2zM18 18h1v1h-1z" fill="#B66D62" />
          {/* Small robot companion in the other hand */}
          <path d="M5 23h2v-2h1v2h3v1h1v7h-1v2H4v-2H3v-6h2z" fill="#20252D" />
          <path d="M5 24h5v1h1v5H4v-5h1zM5 31h5v1H5z" fill="#DFC664" />
          <path d="M5 25h5v3H5z" fill="#455365" />
          <path d="M6 26h1v1H6zM8 26h1v1H8z" fill="#E8F4DE" />
          <path d="M6 29h3v1H6z" fill="#F5E4A0" />
          <path d="M10 28h2v3h-2z" fill="#E8B78E" />
        </g>
      </svg>
    </button>
  );
}
