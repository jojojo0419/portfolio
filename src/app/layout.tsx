import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/content/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${profile.name} | ${profile.role}`, template: `%s | ${profile.name}` },
  description: profile.intro,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header container">
          <Link href="/" className="name">
            {profile.name}
          </Link>
          <nav aria-label="Main navigation">
            <a href="#projects">Featured Work</a>
            <a href="#side">Side Work</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <main id="main" className="container">
          {children}
        </main>
        <footer className="container site-footer">
          {profile.name} · {profile.location}
        </footer>
      </body>
    </html>
  );
}
