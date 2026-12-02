import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width">
        <a href="#hero" className="wordmark">VITORIA.DEV</a>
        <span>© {profile.name}</span>
      </div>
    </footer>
  );
}
