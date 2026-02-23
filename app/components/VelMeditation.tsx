import { useState, useRef } from "react";
import { Play, Pause, Music } from "lucide-react";

export function VelMeditation() {
    const [isPlaying, setIsPlaying] = useState(false);
    // In a real app, you would load an mp3 of "Om Saravanabhava" or a drone sound.
    // For now, it's just a UI that simulates the state.
    // const audioRef = useRef<HTMLAudioElement | null>(null);

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
        // if (isPlaying) audioRef.current?.pause(); else audioRef.current?.play();
    };

    return (
        <div className="flex items-center gap-4 bg-temple-stone/60 backdrop-blur-md px-6 py-4 rounded-full border border-peacock-green/30 shadow-lg my-4 group transition-all hover:bg-temple-stone">
            {/* Audio Element Hidden */}
            {/* <audio ref={audioRef} src="/vel_chant.mp3" loop /> */}

            <div className={`p-3 rounded-full flex items-center justify-center transition-all duration-500
                ${isPlaying ? "bg-peacock-green/20 text-murugan-gold shadow-[0_0_15px_rgba(42,157,143,0.5)] scale-110" : "bg-deep-shrine text-sandalwood"}`}>
                <Music size={20} className={isPlaying ? "animate-pulse" : ""} />
            </div>

            <div className="flex-1">
                <h4 className="font-tamil font-semibold text-murugan-gold tracking-wide text-sm">Vel Thavam</h4>
                <p className="text-xs text-stone opacity-80">Vetrivel Veeravel Muzhakkam</p>
            </div>

            <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-murugan-gold text-deep-shrine hover:bg-sandalwood transition-colors shadow-md transform hover:scale-105"
            >
                {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            </button>
        </div>
    );
}
