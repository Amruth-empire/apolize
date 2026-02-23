import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hey Varsha 🌸 – A Personal Apology",
  description: "A heartfelt, handcrafted apology page made with care. Sorry, Varsha.",
  openGraph: {
    title: "Hey Varsha 🌸 – A Personal Apology",
    description: "A heartfelt apology page.",
    type: "website",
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
