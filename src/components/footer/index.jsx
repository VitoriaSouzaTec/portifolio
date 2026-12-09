import { profile } from "@/data/portfolio";

export default function Footer({ home = "" }) {
  return (
    <footer className="site-footer">
      <div className="site-width">
        <a href={`${home}#hero`} className="wordmark">VITORIA.DEV</a>
        <span>© {profile.name}</span>
      </div>
    </footer>
  );
}
