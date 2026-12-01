'use client';

import { useMemo, useState } from 'react';
import { Publication } from '@/types/publication';
import { PublicationPageConfig } from '@/types/page';
import { useMessages } from '@/lib/i18n/useMessages';
import { InlineMarkdown } from '@/components/ui/NotebookMarkdown';
import PublicationItem from './PublicationItem';

interface PublicationsListProps {
    config: PublicationPageConfig;
    publications: Publication[];
    embedded?: boolean;
}

// Search only earns its place once the list is long enough to need it.
const SEARCH_THRESHOLD = 6;
const areaKey = (title: string) => title.toLowerCase().trim().replace(/\s+/g, '-');

export default function PublicationsList({ config, publications, embedded = false }: PublicationsListProps) {
    const messages = useMessages();
    const [query, setQuery] = useState('');
    const Title = embedded ? 'h2' : 'h1';
    const AreaTitle = embedded ? 'h3' : 'h2';

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return publications;
        return publications.filter((pub) =>
            [pub.title, pub.venue, pub.journal, pub.conference, String(pub.year), ...pub.authors.map((a) => a.name)]
                .some((field) => field?.toLowerCase().includes(q))
        );
    }, [publications, query]);

    const groups = useMemo(() => {
        const areas = config.research_areas || [];
        if (areas.length === 0) return [{ key: 'all', title: '', papers: filtered }];
        const keys = new Set(areas.map(areaKey));
        const grouped = areas.map((title) => ({
            key: areaKey(title),
            title,
            papers: filtered.filter((pub) => pub.researchArea === areaKey(title)),
        }));
        const remaining = filtered.filter((pub) => !keys.has(pub.researchArea));
        if (remaining.length > 0) grouped.push({ key: 'other', title: messages.publications.otherResearch, papers: remaining });
        return grouped.filter((group) => group.papers.length > 0);
    }, [config.research_areas, filtered, messages.publications.otherResearch]);

    return (
        <section className="nb-section" id="publications" aria-labelledby="publications-h">
            <header className="nb-publications-intro">
                <Title id="publications-h" className={embedded ? 'nb-h2 nb-publications-title' : 'sr-only'}>{config.title}</Title>
                {config.description && <p className="nb-note"><InlineMarkdown>{config.description}</InlineMarkdown></p>}
            </header>

            {publications.length >= SEARCH_THRESHOLD && (
                <input
                    type="search"
                    className="nb-search"
                    placeholder={messages.publications.searchPlaceholder}
                    aria-label={messages.publications.searchPlaceholder}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            )}

            {filtered.length === 0 ? (
                <p className="nb-meta">{messages.publications.noResults}</p>
            ) : (
                <div className="nb-pub-groups">
                    {groups.map((group) => {
                        const headingId = `publication-area-${group.key}`;
                        return (
                            <section key={group.key} className="nb-pub-group" aria-labelledby={group.title ? headingId : undefined}>
                                {group.title && (
                                    <div className="nb-pub-group-header">
                                        <AreaTitle className="nb-pub-group-title" id={headingId}>{group.title}</AreaTitle>
                                    </div>
                                )}
                                <div>
                                    {group.papers.map((pub) => <PublicationItem key={pub.id} pub={pub} headingLevel={group.title ? (embedded ? 4 : 3) : (embedded ? 3 : 2)} />)}
                                </div>
                            </section>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
