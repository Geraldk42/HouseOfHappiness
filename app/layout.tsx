import type { Metadata } from "next";
import { Cinzel, Outfit } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "House of Happiness | Styled with Love, Designed by Happiness",
  description:
    "House of Happiness (HOH) is a premier event styling and planning company specializing in weddings, baby showers, birthdays, picnics, and corporate events. Let us bring your vision to life.",
  keywords: [
    "event planning",
    "wedding styling",
    "baby shower",
    "birthday party",
    "corporate events",
    "picnic setup",
    "event decor",
    "House of Happiness",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${outfit.variable}`}
    >
      <body style={{ fontFamily: "var(--font-outfit, sans-serif)" }}>
        {children}
      </body>
    </html>
  );
}
