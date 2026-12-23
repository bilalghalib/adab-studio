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
      <head>
        {/* Visit counts (Umami on our own server, no cookies). Live addresses only. */}
        <script
          defer
          src="https://stats.bilalghalib.com/script.js"
          data-website-id="0d66000a-1838-404e-a83b-3855fe7a87cb"
          data-domains="adab.studio,www.adab.studio"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
