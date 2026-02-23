export interface Temple {
    id: string;
    name: string;
    location: string;
    description: string;
    significance: string;
}

export const ARUPADAI_VEEDU: Temple[] = [
    {
        id: "T-01",
        name: "Thiruparankundram",
        location: "Madurai, Tamil Nadu",
        description: "The first Arupadai Veedu. A rock-cut shrine dedicated to Murugan, where he married Deivayanai after defeating Sooran.",
        significance: "Represents the earthly realm, marriage, and victory."
    },
    {
        id: "T-02",
        name: "Tiruchendur",
        location: "Thoothukudi, Tamil Nadu",
        description: "The only Arupadai Veedu situated on the seashore. Built where Murugan vanquished the demon Sooran.",
        significance: "Signifies destruction of ego (Sooran) and ultimate victory."
    },
    {
        id: "T-03",
        name: "Palanimalai",
        location: "Dindigul, Tamil Nadu",
        description: "The abode of Kuzhandhai Velappar. Murugan resides here as a renounced youth holding a spear (Vel) after losing a contest for the fruit of wisdom.",
        significance: "Represents renunciation, simplicity, and the pursuit of true wisdom."
    },
    {
        id: "T-04",
        name: "Thiruveragam",
        location: "Thanjavur, Tamil Nadu",
        description: "Located near Kumbakonam. Here, young Murugan taught the meaning of the primordial sound (Ohm) to his father, Sivan.",
        significance: "Symbolizes supreme knowledge, where the son becomes the teacher (Aasaan)."
    },
    {
        id: "T-05",
        name: "Thiruthani",
        location: "Thiruvallur, Tamil Nadu",
        description: "Situated on a hill with 365 steps representing the days of the year. Here Murugan rested and regained his calm after the war with Sooran, and married Valli.",
        significance: "Represents peace, serenity, and divine love."
    },
    {
        id: "T-06",
        name: "Pazhamudircholai",
        location: "Madurai, Tamil Nadu",
        description: "Located in a dense forest. Here, Murugan resides with both his consorts, Valli and Deivayanai.",
        significance: "Signifies the harmonious balance of action (Seyal - Deivayanai) and will (Viruppam - Valli) with wisdom (Arivu - Murugan)."
    }
];

export function getTempleOfTheDay(): Temple {
    // Basic logic to rotate based on the day of the year
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);

    return ARUPADAI_VEEDU[dayOfYear % ARUPADAI_VEEDU.length];
}
