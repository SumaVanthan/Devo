// Hardcoded verses for Phase 1 Prototype
// These will eventually be replaced by the Vector DB RAG pipeline

export interface Verse {
    id: string;
    source: string;
    tamil: string;
    tanglish: string;
    meaning: string;
    tags: string[];
}

export const MOCK_VERSES: Verse[] = [
    {
        id: "TP-001",
        source: "Tiruppugazh - Muthai Tharu",
        tamil: "முத்தைத்தரு பத்தித் திருநகை\nஅத்திக்கிறை சத்திச் சரவண\nமுத்திக்கொரு வித்துக் குருபர எனவோதும்...",
        tanglish: "Mutthai tharu pathi thiru nagai...",
        meaning: "O Lord who grants the pearls of devotion! O Consort of Deivanai! O Saravana! O Seed of Liberation!",
        tags: ["devotion", "beginning", "prayer"]
    },
    {
        id: "TP-006",
        source: "Tiruppugazh - Eru Mayil Eri",
        tamil: "ஏறுமயிலேறி விளையாடுமுகம் ஒன்றே\nஈசனுடனான மொழிபேசுமுகம் ஒன்றே...",
        tanglish: "Eru mayil eri vilaiyadu mugam ondre...",
        meaning: "One face rides the peacock in play; One face speaks the mantra to Shiva...",
        tags: ["protection", "fear", "anxiety", "majesty"]
    },
    {
        id: "TP-254",
        source: "Tiruppugazh - Naada Vindhu",
        tamil: "நாத விந்துக லாதீ நமோநம\nவேத மந்தர சொரூபா நமோநம...",
        tanglish: "Naada vindhu kalaadhee namo nama...",
        meaning: "Salutations to the Source of Sound and Spirit! Salutations to the Essence of Vedas!",
        tags: ["wisdom", "clarity", "confusion"]
    },
    {
        id: "TP-567",
        source: "Tiruppugazh - Charana Kamalalayathai",
        tamil: "சரண கமலாலயத்தை அரைநிமிஷ நேரமட்டில்\nதவமுறை தியானம் வைக்க அறியாத...",
        tanglish: "Charana kamalaalayathai...",
        meaning: "I do not know how to meditate on your lotus feet for even half a moment...",
        tags: ["grief", "regret", "hopelessness", "surrender"]
    },
    {
        id: "KSK-01",
        source: "Kanda Sashti Kavacham",
        tamil: "காக்க காக்க கனகவேல் காக்க\nநோக்க நோக்க நொடியினில் நோக்க...",
        tanglish: "Kaakka kaakka kanagavel kaakka...",
        meaning: "Protect! Protect! May the Golden Vel protect! Look upon me! Look upon me in a second!",
        tags: ["protection", "fear", "danger", "anxiety"]
    }
];

export function getVerseForEmotion(emotion: string): Verse {
    const relevant = MOCK_VERSES.filter(v => v.tags.includes(emotion.toLowerCase()));
    if (relevant.length > 0) {
        return relevant[Math.floor(Math.random() * relevant.length)];
    }
    return MOCK_VERSES[0]; // Default to Muthai Tharu
}

export function getThiruppugazhOfTheDay(): Verse {
    const thiruppugazhVerses = MOCK_VERSES.filter(v => v.source.includes("Tiruppugazh"));
    if (thiruppugazhVerses.length === 0) return MOCK_VERSES[0];

    // Rotate based on the day of the year
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);

    return thiruppugazhVerses[dayOfYear % thiruppugazhVerses.length];
}

