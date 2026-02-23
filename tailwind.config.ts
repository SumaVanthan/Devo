import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
            colors: {
                "seyon-red": "#E63946", // Base red (keep existing partial compatibility)
                "seyon-glow": "#FF8A80",
                "nature-green": "#2A9D8F",
                earth: "#4A403A",
                stone: "#A8A29E",
                palm: "#E9C46A",
                forest: "#264653",
                "fire-orange": "#F4A261",

                // New Murugan Peacock Palette
                "peacock-green": "#0B4635", // Deep Forest Green (Main)
                "peacock-light": "#15803d", // Vibrant Green
                "peacock-blue": "#0F52BA", // The neck color (Sapphire)
                "murugan-gold": "#FFD700", // Keep Gold (it matches peacock feathers)
                "temple-stone": "#1F2937", // Darker stone
                "deep-shrine": "#051812", // Very dark green-black background
                "sandalwood": "#E5C687", // Chandanam color
                "kumkum": "#C41E3A", // Deep red
            },
            fontFamily: {
                tamil: ['"Noto Serif Tamil"', "serif"],
                sans: ['"Inter"', "sans-serif"],
                organic: ['"Outfit"', "sans-serif"], // For UI elements
            },
            animation: {
                "fade-up": "fadeUp 0.5s ease-out forwards",
                breathe: "breathe 4s ease-in-out infinite",
                "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                "shimmer": "shimmer 2s linear infinite",
                "spin-slow": "spin 8s linear infinite",
            },
            keyframes: {
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(10px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                breathe: {
                    "0%, 100%": { transform: "scale(1)" },
                    "50%": { transform: "scale(1.05)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200%" },
                    "100%": { backgroundPosition: "200%" },
                },
            },
        },
    },
    plugins: [],
};
export default config;
