import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const { message } = await req.json();

        if (!message) {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 });
        }

        const apiKey = process.env.ELEVENLABS_API_KEY;
        const voiceId = process.env.ELEVENLABS_VOICE_ID;

        if (!apiKey || !voiceId) {
            console.error("Missing ElevenLabs keys");
            return NextResponse.json({ error: 'Server misconfigured (Missing keys)' }, { status: 500 });
        }

        // Debugging: Log partial keys to server console
        console.log("TTS Request received. Key loaded:", apiKey ? "Yes (" + apiKey.substring(0, 4) + "...)" : "No");
        console.log("Voice ID:", voiceId);

        const response = await fetch(
            `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
            {
                method: 'POST',
                headers: {
                    'Accept': 'audio/mpeg',
                    'Content-Type': 'application/json',
                    'xi-api-key': apiKey,
                },
                body: JSON.stringify({
                    text: message,
                    model_id: "eleven_multilingual_v2", // Best for Tamil
                    voice_settings: {
                        stability: 0.5,
                        similarity_boost: 0.75,
                    },
                }),
            }
        );

        if (!response.ok) {
            const errorText = await response.text();
            console.error("ElevenLabs API Error detailed:", errorText);
            return NextResponse.json({ error: `ElevenLabs Error: ${errorText}` }, { status: response.status });
        }

        const audioBuffer = await response.arrayBuffer();

        return new NextResponse(audioBuffer, {
            headers: {
                'Content-Type': 'audio/mpeg',
                'Content-Length': audioBuffer.byteLength.toString(),
            },
        });

    } catch (error) {
        console.error('Error in TTS route:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
