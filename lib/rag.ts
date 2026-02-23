import fs from 'fs';
import path from 'path';

export type MuruganChunk = {
    content: string;
    metadata: {
        source_type: string;
        emotion_theme: string;
        tone: string;
        language: string;
        summary: string;
    };
};

// Simple in-memory cache
let chunksCache: MuruganChunk[] | null = null;

export const loadChunks = (): MuruganChunk[] => {
    if (chunksCache) return chunksCache;

    try {
        const filePath = path.join(process.cwd(), 'data', 'murugan_500_chunks_rag_ready.json');
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        chunksCache = JSON.parse(fileContent) as MuruganChunk[];
        console.log(`Loaded ${chunksCache.length} chunks.`);
        return chunksCache;
    } catch (error) {
        console.error("Failed to load chunks:", error);
        return [];
    }
};

// Simple keyword/theme match for MVP (since we don't have embeddings set up yet)
// in a real app, this would be vector similarity.
export const findRelevantChunks = (query: string, emotion?: string): MuruganChunk[] => {
    const chunks = loadChunks();

    // 1. Filter by emotion if provided
    let filtered = chunks;
    if (emotion) {
        filtered = chunks.filter(c =>
            c.metadata.emotion_theme.toLowerCase().includes(emotion.toLowerCase())
        );
    }

    // 2. If no emotion or few results, search content for keywords
    if (filtered.length < 3) {
        const queryLower = query.toLowerCase();
        const contentMatches = chunks.filter(c =>
            c.content.toLowerCase().includes(queryLower) ||
            c.metadata.summary.toLowerCase().includes(queryLower)
        );
        // Deduplicate and combine
        const set = new Set([...filtered, ...contentMatches]);
        filtered = Array.from(set);
    }

    // 3. Random shuffle top results to give variety
    return filtered.sort(() => 0.5 - Math.random()).slice(0, 3);
};
