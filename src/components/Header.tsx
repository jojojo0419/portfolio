import Link from "next/link";
import { profile } from "@/content/profile";

export function Header() {
  return <header className="site-header container">
    <Link href="/" className="name">{profile.name}</Link>
    <nav aria-label="Main navigation">
      <Link href="/#projects">Projects</Link>
      <Link href="/#experience">Experience</Link>
      <Link href="/#contact">Contact</Link>
    </nav>
  </header>;
}
