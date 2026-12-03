'use client';

import Link from 'next/link';
import { Publication } from '@/types/publication';
import { labels } from '@/lib/labels';
import PublicationItem from '@/components/publications/PublicationItem';

interface SelectedPublicationsProps {
    publications: Publication[];
    title?: string;
}

export default function SelectedPublications({ publications, title }: SelectedPublicationsProps) {
    return (
        <section className="nb-section" id="selected-publications" aria-labelledby="selected-publications-h">
            <h2 id="selected-publications-h" className="nb-h2">{title || labels.home.selectedPublications}</h2>
            <p className="nb-note">{labels.publications.equalContribution}</p>
            <div>
                {publications.map((pub) => <PublicationItem key={pub.id} pub={pub} variant="selected" />)}
            </div>
            <p className="nb-pub-links" style={{ marginTop: 16 }}>
                <Link href="/publications">
                    <span>{labels.home.viewAll}</span>
                </Link>
            </p>
        </section>
    );
}
