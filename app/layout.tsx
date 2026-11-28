import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adab Studio",
  description:
    "Right time. Right place. Right thing. Instruments proportioned to a human life: Cursive, Sourced, Versed, Find Your People, and Banter.",
  openGraph: {
    title: "Adab Studio",
    description:
      "Tools for human capacity, honest alignment, and shared craft. Software shaped by who is present, what is at stake, and what the moment asks.",
    type: "website",
    url: "https://adab.studio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
