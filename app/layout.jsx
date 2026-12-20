import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

//components
import Header from "@/components/Header/Header";
import PageTransitions from "@/components/PageTransitions/PageTransitions";
import StairTransitions from "@/components/StairTransitions";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: '--font-jetbrainsMono',
});

const description =
  "Julian Mazaira is a senior software engineer who designs and builds interactive products: real-time collaborative canvases, AI-assisted image editing and enterprise interfaces.";

export const metadata = {
  metadataBase: new URL("https://julianbuilds.com"),
  title: {
    default: "Julian Mazaira | Julian Builds",
    template: "%s | Julian Builds",
  },
  description,
  authors: [{ name: "Julian Mazaira" }],
  openGraph: {
    title: "Julian Mazaira | Julian Builds",
    description,
    url: "/",
    siteName: "Julian Builds",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Julian Mazaira | Julian Builds",
    description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={jetbrainsMono.className}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-primary"
        >
          Skip to content
        </a>
        <Header />
        <StairTransitions />
        <PageTransitions>
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
        </PageTransitions>
      </body>
    </html>
  );
}
