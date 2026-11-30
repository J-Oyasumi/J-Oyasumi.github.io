export interface BasePageConfig {
    type: 'about' | 'publication' | 'card' | 'text' | 'life';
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
        photos: LifePhoto[];
    }[];
}
