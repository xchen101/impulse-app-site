import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pause - Defeat capitalism one cancelled purchase at a time",
  description: "Track your impulses, see through manipulation. An anti-consumerist app for mindful spending.",
  openGraph: {
    title: "Pause - Defeat capitalism one cancelled purchase at a time",
    description: "Track your impulses, see through manipulation. An anti-consumerist app for mindful spending.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
