import { useState, useEffect } from "react";
import { getThiruppugazhOfTheDay, Verse } from "@/lib/data/verses";
import { getTempleOfTheDay, Temple } from "@/lib/data/temples";
import { Sparkles, MapPin } from "lucide-react";

export function DailyDarshan() {
    const [verse, setVerse] = useState<Verse | null>(null);
    const [temple, setTemple] = useState<Temple | null>(null);

    useEffect(() => {
        setVerse(getThiruppugazhOfTheDay());
        setTemple(getTempleOfTheDay());
    }, []);

    if (!verse || !temple) return null;

    return (
        <div className="w-full max-w-2xl bg-deep-shrine/40 backdrop-blur-md rounded-2xl border border-murugan-gold/20 p-6 flex flex-col md:flex-row gap-6 shadow-xl text-sandalwood mt-6 animate-fade-up">

            {/* Verse of the Day */}
            <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2 text-murugan-gold">
                    <Sparkles size={18} />
                    <h3 className="font-tamil font-bold tracking-wide">Thiruppugazh of the Day</h3>
                </div>
                <p className="font-tamil text-sm leading-relaxed whitespace-pre-line text-stone">
                    {verse.tamil}
                </p>
                <p className="text-xs text-peacock-light italic opacity-80">
                    "{verse.meaning}"
                </p>
            </div>

            <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-murugan-gold/20 to-transparent"></div>
            <div className="md:hidden h-px bg-gradient-to-r from-transparent via-murugan-gold/20 to-transparent"></div>

            {/* Temple of the Day */}
            <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2 text-peacock-light">
                    <MapPin size={18} />
                    <h3 className="font-tamil font-bold tracking-wide">Arupadai Veedu</h3>
                </div>
                <div>
                    <h4 className="font-tamil text-murugan-gold font-semibold">{temple.name}</h4>
                    <p className="text-xs text-stone opacity-70 mb-2">{temple.location}</p>
                    <p className="text-sm text-stone leading-relaxed">
                        {temple.description}
                    </p>
                </div>
            </div>

        </div>
    );
}
