'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface PublicationPreviewProps {
    title: string;
    poster: string;
    video?: string;
    aspectRatio?: string;
}

export default function PublicationPreview({ title, poster, video, aspectRatio }: PublicationPreviewProps) {
    const figureRef = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const media = videoRef.current;
        const figure = figureRef.current;
        if (!video || !media || !figure || failed) return;

        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        let visible = false;
        const updatePlayback = () => {
            const shouldPlay = visible && !document.hidden && !preference.matches;
            if (!shouldPlay) {
                media.pause();
                return;
            }
            // Load clips only when they can actually play, keeping offscreen and
            // reduced-motion visits on the lightweight static poster.
            if (!media.getAttribute('src')) media.src = `/papers/${video}`;
            media.muted = true;
            void media.play().catch(() => {
                // Keep the poster visible if the browser blocks muted autoplay.
            });
        };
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
            media.pause();
        };
    }, [video, failed]);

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
            aria-label={`${title} research preview`}
            onError={() => setFailed(true)}
        />
    ) : null;

    return (
        <figure ref={figureRef} className={video && !failed ? 'nb-pub-preview' : undefined}>
            {video && !failed ? media : (
                <Image src={`/papers/${poster}`} alt={`${title} teaser figure`} width={440} height={275} />
            )}
        </figure>
    );
}
