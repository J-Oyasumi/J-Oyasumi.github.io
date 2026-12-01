'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import dynamic from 'next/dynamic';
import { ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
import type { LifePageConfig, LifePhoto } from '@/types/page';

const WanderingMap = dynamic(() => import('./WanderingMap'));

function PhotoCredit({ photo }: { photo: LifePhoto }) {
    return (
        <span className="nb-life-credit">
            {photo.sample && <span>Sample image</span>}
            {photo.credit && (photo.source ? (
                <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.credit}</a>
            ) : <span>{photo.credit}</span>)}
        </span>
    );
}

export default function LifePage({ config, embedded = false }: { config: LifePageConfig; embedded?: boolean }) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const dialogTitleId = useId();
    const photos = config.albums.flatMap((album) => album.photos || []);
    const activePhoto = activeIndex === null ? null : photos[activeIndex];
    const isOpen = activeIndex !== null;
    const AlbumTitle = embedded ? 'h3' : 'h2';

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (isOpen && !dialog.open) dialog.showModal();
        if (!isOpen && dialog.open) dialog.close();
        if (!isOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = previousOverflow; };
    }, [isOpen]);

    const movePhoto = (direction: number) => {
        setActiveIndex((current) => current === null || photos.length === 0
            ? current
            : (current + direction + photos.length) % photos.length);
    };

    return (
        <section id="life-top" className="nb-life" aria-label={config.title}>
            {config.albums.map((album, albumIndex) => {
                const offset = config.albums.slice(0, albumIndex).reduce((count, item) => count + (item.photos?.length || 0), 0);
                const isStickers = album.layout === 'stickers';
                return (
                    <section key={album.id} id={`life-${album.id}`} className={`nb-life-album nb-life-album-${album.id}`} aria-labelledby={`life-${album.id}-title`}>
                        <header className="nb-life-album-heading">
                            <AlbumTitle id={`life-${album.id}-title`}>{album.title}</AlbumTitle>
                            {album.description && <div className="nb-life-album-description"><ReactMarkdown components={{ a: ({ children, ...props }) => <a {...props} className="nb-link">{children}</a> }}>{album.description}</ReactMarkdown></div>}
                        </header>
                        {album.map ? <WanderingMap places={album.map.places} /> : <div className={`nb-life-photos${isStickers ? ' nb-life-stickers' : ''}`}>
                            {(album.photos || []).map((photo, photoIndex) => (
                                <figure key={photo.image} className="nb-life-photo">
                                    <button type="button" className="nb-life-frame" aria-label={`View ${photo.title}${photo.sample ? ' (sample image)' : ''}`} onClick={() => setActiveIndex(offset + photoIndex)}>
                                        <Image src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} priority={albumIndex === 0 && photoIndex === 0} sizes={isStickers ? '(max-width: 720px) 40vw, (max-width: 1000px) 28vw, 230px' : '(max-width: 720px) calc(100vw - 56px), (max-width: 1120px) 60vw, 650px'} />
                                    </button>
                                    {!isStickers && <figcaption>
                                        <span className="nb-life-caption-title">{photo.title}</span>
                                        {photo.note && <span className="nb-life-photo-note">{photo.note}</span>}
                                        <PhotoCredit photo={photo} />
                                    </figcaption>}
                                </figure>
                            ))}
                        </div>}
                    </section>
                );
            })}

            <footer className="nb-life-footer"><a className="nb-link" href="#life-top">Back to top</a></footer>

            <dialog ref={dialogRef} className="nb-life-lightbox" aria-labelledby={dialogTitleId}
                onClose={() => setActiveIndex(null)} onCancel={() => setActiveIndex(null)}
                onClick={(event) => { if (event.target === dialogRef.current) setActiveIndex(null); }}
                onKeyDown={(event) => {
                    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                        event.preventDefault();
                        movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
                    }
                }}>
                <div className="nb-life-lightbox-content">
                    <header className="nb-life-lightbox-heading">
                        <h2 id={dialogTitleId}>{activePhoto?.title || 'Photo'}</h2>
                        <button type="button" className="nb-life-control" aria-label="Close photo" onClick={() => setActiveIndex(null)}><XMarkIcon aria-hidden="true" /></button>
                    </header>
                    {activePhoto && <Image className="nb-life-full-image" src={activePhoto.image} alt={activePhoto.alt} width={activePhoto.width} height={activePhoto.height} sizes="90vw" />}
                    <footer className="nb-life-lightbox-footer">
                        <div aria-live="polite">{activePhoto && <PhotoCredit photo={activePhoto} />}</div>
                        {photos.length > 1 && <div className="nb-life-lightbox-nav">
                            <button type="button" className="nb-life-control" aria-label="Previous photo" onClick={() => movePhoto(-1)}><ChevronLeftIcon aria-hidden="true" /></button>
                            <span aria-live="polite">{activeIndex === null ? 0 : activeIndex + 1} / {photos.length}</span>
                            <button type="button" className="nb-life-control" aria-label="Next photo" onClick={() => movePhoto(1)}><ChevronRightIcon aria-hidden="true" /></button>
                        </div>}
                    </footer>
                </div>
            </dialog>
        </section>
    );
}
