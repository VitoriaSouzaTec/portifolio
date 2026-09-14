import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle py-6 px-6">
      <p className="text-center text-text-muted text-xs">
        © {profile.year} {profile.name}
      </p>
    </footer>
  );
}
