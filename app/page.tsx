"use client";

import { useState, useEffect, useRef } from "react";
import { Mic, Send, Sparkles, Flame, Moon, Sun, HeartCrack } from "lucide-react";
import { DailyDarshan } from "@/app/components/DailyDarshan";
import { VelMeditation } from "@/app/components/VelMeditation";
import { VowTracker } from "@/app/components/VowTracker";

/* ─── Murugan Avatar (Animated Image) ─────────────────── */
function MuruganAvatar({ isSpeaking, isListening }: { isSpeaking: boolean; isListening: boolean }) {
    return (
        <div className="relative flex items-center justify-center py-6">
            {/* Divine Aura (Glow) */}
            <div className={`absolute w-48 h-48 rounded-full blur-[40px] transition-all duration-1000 
                ${isSpeaking ? "bg-murugan-gold/60 scale-125" : "bg-peacock-green/20 scale-100"}`} />

            {/* Avatar Image Container */}
            <div className={`relative z-10 w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-murugan-gold/50 shadow-2xl overflow-hidden transition-all duration-700
                ${isSpeaking ? "scale-105 border-murugan-gold shadow-[0_0_40px_rgba(255,215,0,0.6)]" : "scale-100 border-murugan-gold/30"}`}>

                {/* The Image Itself */}
                <div
                    className="w-full h-full bg-[url('/background.png')] bg-cover bg-top"
                    role="img"
                    aria-label="Lord Murugan Avatar"
                />

                {/* Inner Highlight Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-deep-shrine/60 to-transparent pointer-events-none`} />
            </div>

            {/* Listening Pulse Ring */}
            {isListening && (
                <div className="absolute inset-0 border-2 border-peacock-light/60 rounded-full animate-ping scale-150" />
            )}
        </div>
    );
}

// ... inside Home component return:
// <MuruganAvatar isSpeaking={isSpeaking} isListening={isListening} />

/* ─── Triage Chip ────────────────────────────────────── */
function TriageChip({ label, icon, onClick }: { label: string; icon: React.ReactNode; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-2 px-4 py-2 bg-temple-stone/50 border border-peacock-green/30 rounded-full hover:bg-peacock-green/20 hover:border-murugan-gold/60 transition-all group"
        >
            <span className="text-murugan-gold/70 group-hover:text-murugan-gold">{icon}</span>
            <span className="text-sm font-tamil text-stone group-hover:text-sandalwood">{label}</span>
        </button>
    );
}

export default function Home() {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [response, setResponse] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [isGriefMode, setIsGriefMode] = useState(false);
    const [hasStartedChat, setHasStartedChat] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const recognitionRef = useRef<any>(null);

    // Initial Greeting
    useEffect(() => {
        // Delayed welcome to let fonts load
        setTimeout(() => {
            setResponse("Vetrivel Veeravel. Welcome... Murugan is here for you.");
        }, 1000);
    }, []);

    // Speech Recognition Setup
    useEffect(() => {
        if (typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
            const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.lang = "ta-IN";
            recognitionRef.current.onresult = (event: any) => {
                const text = event.results[0][0].transcript;
                setTranscript(text);
                handleSend(text);
            };
            recognitionRef.current.onend = () => setIsListening(false);
        }
    }, []);

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
        } else {
            setTranscript("");
            recognitionRef.current?.start();
            setIsListening(true);
        }
    };

    const handleSend = async (text: string) => {
        if (!text.trim()) return;
        setIsLoading(true);
        setHasStartedChat(true); // Hide new features once user starts chatting
        // setResponse(""); // Optional: clear old response or keep it until new one comes

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: text, isGriefMode }),
            });
            const data = await res.json();
            setResponse(data.text);

            // TTS would go here (using data.text)
            // For now, simulate speaking state for 3 seconds
            setIsSpeaking(true);
            setTimeout(() => setIsSpeaking(false), 4000);

        } catch (err) {
            setResponse("Connection to the temple is weak. Pray and try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const quickActions = [
        { label: "My heart is heavy", icon: <Moon size={14} />, text: "I am feeling very heavy hearted." },
        { label: "I am afraid", icon: <Flame size={14} />, text: "I am being overcome by fear." },
        { label: "I feel lonely", icon: <Sun size={14} />, text: "I feel very lonely and lost." },
    ];

    return (
        <main className={`min-h-screen flex flex-col items-center justify-between p-6 overflow-hidden relative selection:bg-peacock-green selection:text-white transition-colors duration-1000 ${isGriefMode ? "bg-[#0b0c10] text-stone" : "bg-deep-shrine text-sandalwood"}`}>

            {/* Background Image (User Provided PNG) - Breathing Animation */}
            <div className={`absolute inset-0 bg-[url('/background.png')] bg-cover bg-center bg-no-repeat fixed transition-all duration-[4000ms] ease-in-out 
                ${isSpeaking ? "scale-105 opacity-50" : "scale-100 opacity-30"}
                ${isGriefMode ? "grayscale opacity-10 blur-sm" : ""}`}
            />

            {/* Gradient Overlay for Text Readability */}
            <div className={`absolute inset-0 pointer-events-none transition-colors duration-1000 ${isGriefMode ? "bg-gradient-to-b from-[#0b0c10]/90 via-transparent to-[#0b0c10]/90" : "bg-gradient-to-b from-deep-shrine/80 via-transparent to-deep-shrine/80"}`} />

            {/* Header */}
            <header className="z-10 w-full flex justify-between items-center mt-2 px-4 max-w-4xl relative">
                <div className="flex-1"></div>
                <div className="text-center flex-1">
                    <h1 className={`text-xl md:text-2xl font-tamil font-bold tracking-wide drop-shadow-md transition-colors ${isGriefMode ? "text-stone/80" : "text-murugan-gold"}`}>
                        Murugan Arul
                    </h1>
                    <p className={`text-xs tracking-[0.3em] uppercase mt-1 transition-colors ${isGriefMode ? "text-stone/50" : "text-peacock-light opacity-80"}`}>
                        Your Spiritual Companion
                    </p>
                </div>
                <div className="flex-1 flex justify-end">
                    <button
                        onClick={() => setIsGriefMode(!isGriefMode)}
                        className={`p-2 rounded-full border transition-all ${isGriefMode ? "bg-stone/20 border-peacock-light text-peacock-light shadow-[0_0_15px_rgba(42,157,143,0.3)]" : "bg-temple-stone/40 border-stone/20 text-stone hover:text-murugan-gold"}`}
                        title="Grief Companion Mode"
                    >
                        <HeartCrack size={18} />
                    </button>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl z-10 space-y-8">

                {/* Animated Avatar */}
                <MuruganAvatar isSpeaking={isSpeaking} isListening={isListening} />

                {/* Response Card (Glassmorphism for readability) */}
                <div className={`w-full max-w-2xl text-center transition-all duration-700 
                    ${response ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>

                    <div className="bg-deep-shrine/60 backdrop-blur-md p-6 rounded-2xl border border-peacock-green/30 shadow-2xl mx-4">
                        <p className="text-lg md:text-2xl font-tamil leading-loose text-sandalwood drop-shadow-lg">
                            {response}
                        </p>
                    </div>
                </div>

                {/* Loading State */}
                {isLoading && (
                    <div className="flex items-center gap-2 text-stone text-sm font-tamil animate-pulse">
                        <Sparkles size={16} className={isGriefMode ? "text-peacock-light" : "text-murugan-gold"} />
                        <span>{isGriefMode ? "I am here with you..." : "Grace is arriving..."}</span>
                    </div>
                )}
            </div>

            {/* New Features Container (Only show when not interacting) */}
            {!hasStartedChat && !isLoading && (
                <div className="z-10 w-full max-w-4xl flex flex-col items-center gap-6 mb-8 animate-fade-in">
                    {!isGriefMode && <DailyDarshan />}
                    <div className="flex flex-col md:flex-row gap-6 items-center justify-center w-full">
                        {!isGriefMode && <VelMeditation />}
                        <VowTracker />
                    </div>
                </div>
            )}

            {/* Controls */}
            <div className="z-10 w-full max-w-lg flex flex-col items-center gap-6 mb-8">

                {/* Triage Chips */}
                {!hasStartedChat && !isLoading && (
                    <div className="flex flex-wrap justify-center gap-3 animate-fade-up">
                        {quickActions.map((action) => (
                            <TriageChip
                                key={action.label}
                                label={action.label}
                                icon={action.icon}
                                onClick={() => handleSend(action.text)}
                            />
                        ))}
                    </div>
                )}

                {/* Microphone */}
                <button
                    onClick={toggleListening}
                    className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 
                        ${isListening
                            ? "bg-peacock-green text-white shadow-[0_0_30px_rgba(42,157,143,0.6)] scale-110"
                            : "bg-temple-stone text-stone hover:bg-peacock-green/20 border border-peacock-green/30"}`}
                >
                    <Mic className={`w-8 h-8 ${isListening ? "animate-pulse" : ""}`} />
                </button>

                {/* Text Input Fallback */}
                <input
                    type="text"
                    placeholder="Tell me what burdens your heart..."
                    className="w-full max-w-xs bg-transparent border-b border-stone/20 py-2 text-center text-stone focus:outline-none focus:border-murugan-gold/50 transition-colors text-sm font-tamil placeholder:text-stone/30"
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSend((e.currentTarget as HTMLInputElement).value);
                            (e.currentTarget as HTMLInputElement).value = "";
                        }
                    }}
                />
            </div>
        </main>
    );
}
