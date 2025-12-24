export interface TimelineEvent {
    id: string;
    year: string;
    title: string;
    description: string;
    image?: string;
    category: "ancient" | "colonial" | "independence" | "war" | "post-war";
}

export interface ReligionContent {
    id: string;
    title: string; // e.g., "Pre-Hinduism"
    description: string;
    details: {
        title: string;
        content: string;
        image?: string;
    }[];
}

export interface MemorialItem {
    id: string;
    name?: string; // or title of event
    date?: string;
    description: string;
    type: "civilian" | "mullivaikkal" | "event";
}
