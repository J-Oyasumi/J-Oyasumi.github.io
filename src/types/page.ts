export interface BasePageConfig {
    type: 'publication' | 'card' | 'life' | 'research';
    title: string;
    description?: string;
}

export interface PublicationPageConfig extends BasePageConfig {
    type: 'publication';
    source: string;
    research_areas?: string[];
}

export interface ResearchPageConfig extends BasePageConfig {
    type: 'research';
    roadmap_title: string;
    landscape?: {
        title: string;
        description: string;
        regions: {
            id: 'foundation' | 'human-video' | 'humanoid' | 'dexterity' | 'collaboration';
            label: string;
            x: number;
            y: number;
        }[];
        papers: { id: string; x: number; y: number }[];
        current: { label: string; note: string; x: number; y: number };
    };
    game: {
        map_label: string;
        hint: string;
        mobile_hint: string;
        paper_label: string;
        goal_label: string;
        direction_label: string;
        next_question_label: string;
    };
    threads: {
        id: string;
        title: string;
        motivation: string;
        description: string;
        obstacle: string;
        next_question: string;
        focus?: string;
        papers: string[];
    }[];
    current: {
        label: string;
        node_title: string;
        node_note: string;
        description: string;
        logo: string;
    };
    vision: { title: string; description: string };
}

export interface CardItem {
    title: string;
    subtitle?: string;
    /** "2025-06", or use start/end for a range */
    date?: string;
    start?: string;
    end?: string;
    content?: string;
    tags?: string[];
    link?: string;
    image?: string;
}

export interface CardPageConfig extends BasePageConfig {
    type: 'card';
    items: CardItem[];
}

export interface LifePhoto {
    title: string;
    image: string;
    alt: string;
    width: number;
    height: number;
    note?: string;
    sample?: boolean;
    credit?: string;
    source?: string;
}

export interface TravelPlace {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    region?: string;
}

export interface LifePageConfig extends BasePageConfig {
    type: 'life';
    albums: {
        id: string;
        title: string;
        description?: string;
        source?: string;
        layout?: 'spread' | 'stickers';
        photos?: LifePhoto[];
        map?: { places: TravelPlace[] };
    }[];
}

export type PageConfig = PublicationPageConfig | ResearchPageConfig | CardPageConfig | LifePageConfig;
