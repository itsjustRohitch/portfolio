import type { Metadata } from "next";
import { Space_Grotesk, Inter, Inconsolata } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const inconsolata = Inconsolata({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-inconsolata",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} — ${PROFILE.role}`,
  description: PROFILE.pitch,
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "AI Systems Engineer",
    "ML Engineer",
    "RAG",
    "Agentic Workflows",
    "FAISS",
    "PyTorch",
    "Chinta Sri Durga Rohit",
  ],
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.pitch,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${inconsolata.variable}`}
    >
      <body className="min-h-screen bg-[#EBF3EB] text-[#0A0A0A] antialiased">
        {children}
      </body>
    </html>
  );
}
