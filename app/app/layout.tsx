import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation, Footer } from "./components/navigation";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hary — Software Engineering, AI & Education Platform",
  description:
    "Software engineering, AI agents, automation, education, training and community for Nigerian, African and international clients. Transparent pricing, education you can trust.",
  openGraph: {
    title: "Hary — Software Engineering, AI & Education Platform",
    description: "Build software, learn skills, join a community. Transparent engineering and education for African and international clients.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: React.PropsWithChildren) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
