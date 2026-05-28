import { Inter, JetBrains_Mono, Zen_Old_Mincho } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const zenOldMincho = Zen_Old_Mincho({
  variable: "--font-zen-old-mincho",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://sushi-delivery.example.com"),
  title: {
    default: "Kage — late-night sushi, delivered.",
    template: "%s · Kage",
  },
  description:
    "A cinematic Tokyo-midnight sushi bar. Hand-cut nigiri, sashimi, and seasonal sets, delivered after dark.",
  keywords: [
    "sushi delivery",
    "tokyo sushi",
    "premium sushi",
    "omakase delivery",
    "late-night sushi",
  ],
  openGraph: {
    title: "Kage — late-night sushi, delivered.",
    description:
      "A cinematic Tokyo-midnight sushi bar. Delivered after dark.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kage — late-night sushi, delivered.",
    description: "A cinematic Tokyo-midnight sushi bar. Delivered after dark.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport = {
  themeColor: "#0a0b14",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${zenOldMincho.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
