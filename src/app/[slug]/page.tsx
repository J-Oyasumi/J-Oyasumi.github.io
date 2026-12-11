import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPageConfig, getLifePageContent } from '@/lib/content';
import { getConfig } from '@/lib/config';
import { getPublications } from '@/lib/publications';
import PublicationsList from '@/components/publications/PublicationsList';
import CardPage from '@/components/pages/CardPage';
import LifePage from '@/components/pages/LifePage';
import ResearchPage from '@/components/pages/ResearchPage';
import type { PageConfig } from '@/types/page';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getConfig().navigation
    .filter((nav) => nav.type === 'page' && nav.target !== 'about')
    .map((nav) => ({ slug: nav.target }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = getPageConfig<PageConfig>(slug);
  return config ? { title: config.title, description: config.description } : {};
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const config = getPageConfig<PageConfig>(slug);
  if (!config) notFound();

  let page;
  switch (config.type) {
    case 'publication':
      page = <PublicationsList config={config} publications={getPublications(config.source)} />;
      break;
    case 'research': {
      const publications = getPublications();
      const knownIds = new Set(publications.map((paper) => paper.id));
      for (const thread of config.threads) {
        for (const id of thread.papers) {
          if (!knownIds.has(id)) throw new Error(`Unknown Research publication: ${id}`);
        }
      }
      for (const paper of config.landscape?.papers ?? []) {
        if (!knownIds.has(paper.id)) throw new Error(`Unknown Research landscape publication: ${paper.id}`);
      }
      page = <ResearchPage config={config} publications={publications} />;
      break;
    }
    case 'card':
      page = <CardPage config={config} />;
      break;
    case 'life':
      page = <LifePage config={getLifePageContent(config)} />;
      break;
  }
  return <div className="nb-wrap nb-page">{page}</div>;
}
