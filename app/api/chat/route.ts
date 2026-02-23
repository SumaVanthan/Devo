import { NextRequest, NextResponse } from 'next/server';
import { MURUGAN_SYSTEM_PROMPT, EMOTION_PROMPTS, Emotion } from '@/lib/system_prompt';
import { getVerseForEmotion, MOCK_VERSES } from '@/lib/data/verses';

// Simulation of LLM Generation (Phase 1 Prototype)
// In production, this would call Anthropic Claude or OpenAI GPT-4
async function generateMockAIResponse(userMessage: string, emotion: Emotion, isGriefMode: boolean = false) {
    const verse = getVerseForEmotion(emotion);

    // Constructing a response that mimics the "Murugan" persona based on the rules
    let responseText = "";

    // 1. The Blessing (Tanglish Only)
    if (isGriefMode || emotion === 'grief') {
        responseText += "Kapadhadhinga pa... Unga kastam enaku puriyundhu. ";
    } else if (emotion === 'anxiety') {
        responseText += "Bayam vendam. Murugan irukken. ";
    } else {
        responseText += "Kavalai padadhinga. Ellam sari aagidum. ";
    }

    // 2. The Wisdom (Tanglish Metaphor)
    if (isGriefMode) {
        responseText += "I am here with you in this dark hour. You don't have to carry this burden alone. Let your tears flow, my child.\n\n";
    } else {
        responseText += "Malai pol kastam vandhalum, Athu Panipol vilagi pogum. Unga nambikkai dhaan mukkiyam.\n\n";
    }

    // 3. The Scripture (Thiruppugazh)
    responseText += `Manasu theliya idhai padi:\n\n${verse.tamil}\n\n`;
    responseText += `"${verse.meaning}"\n\n`; // Keeping meaning as is for now, as it might be useful, but removed "Remember this verse" prefix.

    // 4. The Protection
    if (!isGriefMode) {
        responseText += "Vetriveeel! Veeraveeel!";
    } else {
        responseText += "I embrace you with my grace.";
    }

    return {
        text: responseText,
        rag_sources: [verse.source]
    };
}

// Simple keyword-based emotion detection for prototype
function detectEmotion(text: string): Emotion {
    const lower = text.toLowerCase();
    if (lower.includes('sad') || lower.includes('pain') || lower.includes('lost') || lower.includes('துன்பம்')) return 'grief';
    if (lower.includes('fear') || lower.includes('scared') || lower.includes('worry') || lower.includes('பயம்')) return 'anxiety';
    if (lower.includes('alone') || lower.includes('lonely') || lower.includes('தனிமை')) return 'loneliness';
    if (lower.includes('angry') || lower.includes('rage') || lower.includes('கோபம்')) return 'anger';
    return 'devotion'; // Default
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { message, isGriefMode } = body; // 'emotion' can be passed from UI later

        // 1. Emotional Triage
        const detectedEmotion = detectEmotion(message);
        console.log(`User Message: "${message}" | Detected Emotion: ${detectedEmotion} | Grief Mode: ${isGriefMode}`);

        // 2. Generate Response (Simulated for Phase 1)
        const response = await generateMockAIResponse(message, detectedEmotion, isGriefMode);

        return NextResponse.json(response);

    } catch (error) {
        console.error('Error in chat route:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
