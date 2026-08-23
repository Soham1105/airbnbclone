import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 - Airbnb Listing Clone",
  description:
    "Entire serviced apartment in Candolim, Goa, India · Hosted by Mirashya Homes"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-white">{children}</body>
    </html>
  );
}
