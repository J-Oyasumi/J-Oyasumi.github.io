export interface BasePageConfig {
    type: 'about' | 'publication' | 'card' | 'text' | 'life' | 'research';
    title: string;
    description?: string;
}

export interface PublicationPageConfig extends BasePageConfig {
    type: 'publication';
    source: string;
    research_areas?: string[];
}

export interface TextPageConfig extends BasePageConfig {
    type: 'text';
    source: string;
}

export interface ResearchPageConfig extends BasePageConfig {
    type: 'research';
    headline: string;
    roadmap_title: string;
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
    description_source?: string;
    preview_note?: string;
    albums: {
        id: string;
        title: string;
        description?: string;
        description_source?: string;
        source?: string;
        layout?: 'spread' | 'stickers';
        photos?: LifePhoto[];
        map?: { places: TravelPlace[] };
    }[];
}
