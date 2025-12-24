import { ReligionContent } from "@/types";

export const religionContent: ReligionContent[] = [
    {
        id: "pre-hinduism",
        title: "Ancient Worship",
        description: "Before organized religion, Tamils worshipped nature and ancestors.",
        details: [
            {
                title: "Nadukkal (Hero Stones)",
                content: "Stones erected to honor warriors who died in battle, a practice dating back to the Sangam era.",
            },
            {
                title: "Nature Worship",
                content: "Reverence for trees, rivers, and the elements was central to early Tamil spirituality.",
            },
        ],
    },
    {
        id: "hinduism",
        title: "Saivism",
        description: "The dominant faith, centered on Lord Shiva and the grand temples.",
        details: [
            {
                title: "Koneswaram Temple",
                content: "The Temple of the Thousand Pillars in Trincomalee, a classical Shiva temple.",
            },
            {
                title: "Nallur Kandaswamy",
                content: "The spiritual heart of Jaffna, dedicated to Lord Murugan.",
            },
        ],
    },
    {
        id: "buddhism",
        title: "Tamil Buddhism",
        description: "A lesser-known but significant part of Tamil history in the early centuries.",
        details: [
            {
                title: "Manimekalai",
                content: "One of the Five Great Epics of Tamil Literature is a Buddhist work.",
            },
            {
                title: "Ancient Vihares",
                content: "There is archaeological evidence of Tamil Buddhist monasteries in the north and east.",
            },
        ],
    },
];
