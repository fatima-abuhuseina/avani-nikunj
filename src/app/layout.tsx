import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF5ED",
};

export const metadata: Metadata = {
  title: "Avani & Dr. Nikunj — Wedding Invitation",
  description:
    "You are cordially invited to celebrate the wedding ceremonies of Avani & Dr. Nikunj on 24th – 26th January 2027 in Ahmedabad.",
  icons: {
    icon: "/cards/avani/ring.png",
    shortcut: "/cards/avani/ring.png",
    apple: "/cards/avani/ring.png",
  },
  openGraph: {
    title: "Avani & Dr. Nikunj — Wedding Celebration",
    description: "Celebrate with us on 24th – 26th January 2027 in Ahmedabad.",
    images: ["/cards/avani/hero_bg.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Allura&family=Cinzel:wght@400;500;600;700;800&family=EB+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600;1,700&family=Great+Vibes&family=Macondo+Swash+Caps&family=Montserrat:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#FAF5ED] text-[#2C241E]">
        {children}
      </body>
    </html>
  );
}
