import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Sahaay — AI Emergency Response Platform",
  description: "Real-time AI-powered emergency coordination. Track vehicles, dispatch units, and save lives faster with Sahaay.",
  keywords: "emergency response, AI dispatch, ambulance tracking, Sahaay",
  openGraph: {
    title: "Sahaay Emergency Platform",
    description: "AI-powered real-time emergency coordination system",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" className={inter.variable}>
        <body className={inter.className}>{children}</body>
      </html>
    </ClerkProvider>
  );
}