'use client';

import { useState } from 'react';
import { Publication } from '@/types/publication';
import { useMessages } from '@/lib/i18n/useMessages';
import FormattedBibTeXText from './FormattedBibTeXText';
import PublicationPreview from './PublicationPreview';
import { InlineMarkdown } from '@/components/ui/NotebookMarkdown';

// BibTeX fields are sometimes written without a scheme ("lab.github.io/project").
const withScheme = (url: string) => (/^[a-z]+:\/\//i.test(url) ? url : `https://${url}`);

export default function PublicationItem({ pub, variant = 'full', headingLevel = 3 }: { pub: Publication; variant?: 'full' | 'selected'; headingLevel?: 2 | 3 | 4 }) {
    const messages = useMessages();
    const [showAbstract, setShowAbstract] = useState(false);
    const showDetails = variant === 'full';
    const PaperTitle = `h${headingLevel}` as 'h2' | 'h3' | 'h4';
    const venue = pub.venue || pub.journal || pub.conference;
    const citationVenue = venue && pub.year && venue.includes(String(pub.year))
        ? venue
        : [venue, pub.year].filter(Boolean).join(', ');

    const links = [
        pub.url && { label: messages.publications.paper, href: pub.url },
        pub.code && { label: messages.publications.code, href: pub.code },
        pub.website && { label: messages.publications.website, href: pub.website },
        pub.doi && { label: 'DOI', href: `https://doi.org/${pub.doi}` },
    ].filter(Boolean) as Array<{ label: string; href: string }>;

    return (
        <article id={pub.id} className={pub.preview ? 'nb-pub' : 'nb-pub no-figure'}>
            {pub.preview && (
                <PublicationPreview title={pub.title} poster={pub.preview} video={pub.previewVideo} aspectRatio={pub.previewRatio} />
            )}
            <div>
                <PaperTitle className="nb-pub-title"><FormattedBibTeXText nodes={pub.titleNodes} fallback={pub.title} /></PaperTitle>
                <p className="nb-authors">
                    {pub.authors.map((author, idx) => {
                        const name = `${author.name}${author.isCorresponding ? '*' : ''}${author.isCoAuthor ? '#' : ''}`;
                        return (
                            <span key={idx}>
                                {author.isHighlighted ? <span className="nb-me">{name}</span> : name}
                                {idx < pub.authors.length - 1 && ', '}
                            </span>
                        );
                    })}
                </p>
                {showDetails && <p className="nb-venue">
                    <strong>{citationVenue}</strong>
                </p>}
                {showDetails && pub.description && (
                    <p className="nb-desc"><strong className="nb-tldr-label">TL;DR:</strong>{' '}<InlineMarkdown>{pub.description}</InlineMarkdown></p>
                )}
                {(links.length > 0 || (showDetails && pub.abstract)) && (
                    <p className="nb-pub-links">
                        {links.map((link) => (
                            <a key={link.label} href={withScheme(link.href)} target="_blank" rel="noopener noreferrer">
                                <span>{link.label}</span>
                            </a>
                        ))}
                        {showDetails && pub.abstract && (
                            <button type="button" aria-expanded={showAbstract} onClick={() => setShowAbstract(!showAbstract)}>
                                <span>{messages.publications.abstract}</span>
                            </button>
                        )}
                    </p>
                )}
                {showDetails && showAbstract && pub.abstract && <p className="nb-abstract">{pub.abstract}</p>}
            </div>
        </article>
    );
}
