import { profile } from "@/content/profile";
export function Footer() {
  return <footer className="container site-footer">{profile.name} · {profile.location}</footer>;
}
