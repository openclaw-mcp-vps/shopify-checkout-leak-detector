import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify Checkout Leak Detector – Find Where Customers Abandon",
  description: "Track Shopify checkout abandonment with heatmaps and friction point analysis. Stop losing revenue at checkout."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="064b029f-869b-4375-a510-e7f79c9e5af7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
