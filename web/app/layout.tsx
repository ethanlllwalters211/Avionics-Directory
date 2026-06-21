import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Avionics Shop Directory — Find GA Avionics Installers & Dealers",
  description:
    "Find verified general-aviation avionics installation shops near you. Filter by Garmin dealer tier, brand authorization, capabilities, and aircraft type.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="font-bold text-xl text-blue-700 tracking-tight">
              AvionicsDirectory.com
            </Link>
            <nav className="flex gap-5 text-sm text-gray-600">
              <Link href="/brand/garmin" className="hover:text-blue-700">Garmin Dealers</Link>
              <Link href="/services/ads_b_install" className="hover:text-blue-700">ADS-B</Link>
              <Link href="/services/panel_upgrade" className="hover:text-blue-700">Panel Upgrades</Link>
              <Link href="/guides/how-much-does-a-glass-cockpit-upgrade-cost" className="hover:text-blue-700">Guides</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-16 border-t border-gray-200 bg-white py-8 text-center text-sm text-gray-500">
          <div className="max-w-6xl mx-auto px-4 space-y-2">
            <p>© {new Date().getFullYear()} AvionicsDirectory.com — Independent GA avionics shop directory</p>
            <p className="text-xs">
              Not affiliated with Garmin, Avidyne, or any manufacturer. Dealer authorizations independently verified.{" "}
              <Link href="/guides/what-is-a-garmin-platinum-dealer" className="underline hover:text-blue-600">
                What is a Garmin Platinum dealer?
              </Link>
            </p>
            {/* Ad slot — activate with Mediavine/AdThrive once traffic qualifies */}
            <div id="footer-ad-slot" className="hidden" />
          </div>
        </footer>
      </body>
    </html>
  );
}
