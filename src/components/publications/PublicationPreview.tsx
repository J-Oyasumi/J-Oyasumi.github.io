'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PauseIcon, PlayIcon } from '@heroicons/react/24/solid';
import { useMessages } from '@/lib/i18n/useMessages';

interface PublicationPreviewProps {
    title: string;
    poster: string;
    video?: string;
    aspectRatio?: string;
    showControls?: boolean;
}

export default function PublicationPreview({ title, poster, video, aspectRatio, showControls = true }: PublicationPreviewProps) {
    const messages = useMessages();
    const figureRef = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const intentRef = useRef<'auto' | 'play' | 'pause'>('auto');
    const updatePlaybackRef = useRef<(() => void) | null>(null);
    const [playing, setPlaying] = useState(false);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const media = videoRef.current;
        const figure = figureRef.current;
        if (!video || !media || !figure || failed) return;

        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        let visible = false;
        const updatePlayback = () => {
            const shouldPlay = visible && !document.hidden &&
                (intentRef.current === 'play' || (intentRef.current === 'auto' && !preference.matches));
            if (!shouldPlay) {
                media.pause();
                return;
            }
            // Load clips only when they can actually play, keeping offscreen and
            // reduced-motion visits on the lightweight static poster.
            if (!media.getAttribute('src')) media.src = `/papers/${video}`;
            media.muted = true;
            void media.play().catch(() => {
                // Autoplay may be blocked by the browser; the play button remains usable.
            });
        };
        updatePlaybackRef.current = updatePlayback;
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            updatePlayback();
        }, { threshold: 0.15 });

        observer.observe(figure);
        preference.addEventListener('change', updatePlayback);
        document.addEventListener('visibilitychange', updatePlayback);
        return () => {
            observer.disconnect();
            preference.removeEventListener('change', updatePlayback);
            document.removeEventListener('visibilitychange', updatePlayback);
            updatePlaybackRef.current = null;
            media.pause();
        };
    }, [video, failed]);

    const togglePlayback = () => {
        intentRef.current = videoRef.current && !videoRef.current.paused ? 'pause' : 'play';
        updatePlaybackRef.current?.();
    };
    const playbackLabel = `${playing ? messages.publications.pausePreview : messages.publications.playPreview}: ${title}`;
    const media = video && !failed ? (
        <video
            ref={videoRef}
            poster={`/papers/${video.replace(/\.[^.]+$/, '.webp')}`}
            width={440}
            height={275}
            style={{ aspectRatio: aspectRatio || '16 / 9' }}
            muted
            loop
            playsInline
            preload="none"
            aria-label={showControls ? `${title} — ${messages.publications.playPreview}` : undefined}
            aria-hidden={showControls ? undefined : true}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}
        />
    ) : null;

    return (
        <figure ref={figureRef} className={video && !failed ? 'nb-pub-preview' : undefined}>
            {video && !failed ? (
                <>
                    {showControls ? media : (
                        <button className="nb-preview-surface" type="button" aria-label={playbackLabel} onClick={togglePlayback}>
                            {media}
                        </button>
                    )}
                    {showControls && <button
                        className="nb-preview-toggle"
                        type="button"
                        aria-label={playbackLabel}
                        onClick={togglePlayback}
                    >
                        {playing ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
                    </button>}
                </>
            ) : (
                <Image src={`/papers/${poster}`} alt={`${title} teaser figure`} width={440} height={275} />
            )}
        </figure>
    );
}
