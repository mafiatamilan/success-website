import { asset } from "../assets";
import { useState } from "react";

const CLIENTS = [
  { name: "Godrej", logo: asset("Godrej-Logo.png") },
  { name: "Rane TRW", logo: asset("rane trw logo.jpeg") },
  { name: "Johnson Lifts", logo: asset("johnson logo.jpeg") },
  { name: "Cooper", logo: asset("cooper logo.png") },
  { name: "Schwing Stetter", logo: asset("schwing logo.png") },
  { name: "Lotte", logo: asset("lotte logo.png") },
  { name: "TL India", logo: asset("tl india logo.png") },
  { name: "Oilfield", logo: asset("oilfield logo.png") },
  { name: "Metaltek", logo: asset("metaltek logo.webp") },
];

export default function ClientMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="client-marquee-section" aria-label="Trusted Industry Partners">
      <div className="container marquee-header-row">
        <span className="marquee-label">Trusted by Tier-1 OEMs & Industrial Leaders</span>
        <button
          type="button"
          className="marquee-pause-btn"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume logo scroll" : "Pause logo scroll"}
        >
          {paused ? "Resume" : "Pause"}
        </button>
      </div>

      <div className={`marquee-track-wrap${paused ? " paused" : ""}`}>
        <div className="marquee-track">
          {CLIENTS.concat(CLIENTS).map((client, idx) => (
            <div className="marquee-item" key={`${client.name}-${idx}`}>
              <img src={client.logo} alt={client.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
