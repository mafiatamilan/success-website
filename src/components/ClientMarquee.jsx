import { useState } from "react";

const CLIENTS = [
  { name: "Godrej", logo: "/Images/Godrej-Logo.png" },
  { name: "Rane TRW", logo: "/Images/rane trw logo.jpeg" },
  { name: "Johnson Lifts", logo: "/Images/johnson logo.jpeg" },
  { name: "Cooper", logo: "/Images/cooper logo.png" },
  { name: "Schwing Stetter", logo: "/Images/schwing logo.png" },
  { name: "Lotte", logo: "/Images/lotte logo.png" },
  { name: "TL India", logo: "/Images/tl india logo.png" },
  { name: "Oilfield", logo: "/Images/oilfield logo.png" },
  { name: "Metaltek", logo: "/Images/metaltek logo.webp" },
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
