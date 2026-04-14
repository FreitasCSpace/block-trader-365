import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Block-Trader-365.ai — Self-Improving AI Trading Agents",
  description: "Autonomous agents that learn from every trade, adapt to market regimes, and optimize themselves.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
