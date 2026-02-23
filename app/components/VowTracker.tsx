import { useState, useEffect } from "react";
import { Flag, Plus, Check } from "lucide-react";

interface Vow {
    name: string;
    startDate: string;
    targetDays: number;
}

export function VowTracker() {
    const [vow, setVow] = useState<Vow | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [vowName, setVowName] = useState("");
    const [targetDays, setTargetDays] = useState(6); // Default to Skanda Sashti length

    useEffect(() => {
        const saved = localStorage.getItem("murugan_vow");
        if (saved) {
            setVow(JSON.parse(saved));
        }
    }, []);

    const startVow = () => {
        if (!vowName.trim()) return;

        const newVow: Vow = {
            name: vowName,
            startDate: new Date().toISOString(),
            targetDays: targetDays,
        };

        localStorage.setItem("murugan_vow", JSON.stringify(newVow));
        setVow(newVow);
        setIsFormOpen(false);
    };

    const clearVow = () => {
        localStorage.removeItem("murugan_vow");
        setVow(null);
    };

    const calculateProgress = () => {
        if (!vow) return { daysPassed: 0, percent: 0 };
        const start = new Date(vow.startDate);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - start.getTime());
        const daysPassed = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to count today

        const safeDaysPassed = Math.min(daysPassed, vow.targetDays);
        const percent = Math.min(100, (safeDaysPassed / vow.targetDays) * 100);

        return { daysPassed: safeDaysPassed, percent };
    };

    return (
        <div className="w-full max-w-sm flex flex-col items-center">
            {!vow && !isFormOpen && (
                <button
                    onClick={() => setIsFormOpen(true)}
                    className="flex justify-center items-center gap-2 px-6 py-2 bg-temple-stone/40 border-b-2 border-peacock-green text-sandalwood rounded text-sm hover:bg-temple-stone/60 transition-colors"
                >
                    <Flag size={16} />
                    <span>Begin a Kavadi Nonbu</span>
                </button>
            )}

            {isFormOpen && (
                <div className="w-full bg-deep-shrine/80 p-4 rounded-xl border border-murugan-gold/30 flex flex-col gap-3 shadow-lg">
                    <input
                        type="text"
                        placeholder="Nonbu Title (e.g. 6 Days Fasting)"
                        value={vowName}
                        onChange={(e) => setVowName(e.target.value)}
                        className="bg-temple-stone/30 border border-stone/20 rounded p-2 text-sm text-sandalwood placeholder-stone/50 focus:outline-none focus:border-murugan-gold/50"
                    />
                    <div className="flex items-center gap-2">
                        <label className="text-xs text-stone">Days:</label>
                        <input
                            type="number"
                            min="1"
                            max="365"
                            value={targetDays}
                            onChange={(e) => setTargetDays(Number(e.target.value))}
                            className="bg-temple-stone/30 border border-stone/20 rounded p-1 w-16 text-center text-sm text-sandalwood focus:outline-none focus:border-murugan-gold/50"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => setIsFormOpen(false)} className="flex-1 py-1 px-3 text-xs text-stone hover:text-sandalwood">Cancel</button>
                        <button onClick={startVow} className="flex-1 py-1 px-3 bg-murugan-gold text-deep-shrine text-xs font-bold rounded flex justify-center items-center gap-1 hover:bg-sandalwood transition-colors">
                            <Plus size={14} /> Start
                        </button>
                    </div>
                </div>
            )}

            {vow && (
                <div className="w-full bg-gradient-to-br from-deep-shrine/80 to-temple-stone/40 p-4 rounded-xl border border-peacock-green/40 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={clearVow} className="text-xs font-bold text-peacock-light hover:text-white bg-deep-shrine/50 px-2 py-1 rounded">Complete / Cancel</button>
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                        <Flag size={16} className="text-murugan-gold" />
                        <h4 className="font-tamil font-bold text-sandalwood">{vow.name}</h4>
                    </div>

                    <div className="flex justify-between text-xs text-stone mb-1 font-mono">
                        <span>Day {calculateProgress().daysPassed} of {vow.targetDays}</span>
                        <span>{Math.round(calculateProgress().percent)}%</span>
                    </div>

                    <div className="w-full h-2 bg-stone/20 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-peacock-green to-murugan-gold transition-all duration-1000"
                            style={{ width: `${calculateProgress().percent}%` }}
                        />
                    </div>

                    {calculateProgress().daysPassed >= vow.targetDays && (
                        <div className="mt-3 flex items-center justify-center gap-1 text-xs text-murugan-gold font-bold">
                            <Check size={14} /> Nonbu Completed. Vetrivel!
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
