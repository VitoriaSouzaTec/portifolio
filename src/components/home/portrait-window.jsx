import Image from "next/image";
import { profile } from "@/data/portfolio";

export default function PortraitWindow() {
  return (
    <div className="portrait-window scanlines">
      <div className="portrait-bar" aria-hidden="true">
        <span>PORTRAIT_01.JPG</span>
        <span className="window-controls"><i>−</i><i>□</i><i>×</i></span>
      </div>
      <div className="portrait-image">
        <Image
          src={profile.photo}
          alt={`Retrato de ${profile.name}`}
          fill
          priority
          sizes="(min-width: 1600px) 290px, (min-width: 800px) 18vw, 240px"
        />
      </div>
    </div>
  );
}
