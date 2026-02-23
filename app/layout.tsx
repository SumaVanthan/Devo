import type { Metadata } from "next";
import { Inter, Noto_Serif_Tamil, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const notoserifTamil = Noto_Serif_Tamil({
    subsets: ["tamil"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-noto-serif-tamil",
});
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "Murugan Arul | முருகன் அருள்",
    description: "A Tamil Spiritual Companion App",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ta">
            <body className={`${inter.className} ${notoserifTamil.variable} ${outfit.variable} bg-deep-shrine text-sandalwood antialiased selection:bg-peacock-green selection:text-white`}>
                {children}
            </body>
        </html>
    );
}
