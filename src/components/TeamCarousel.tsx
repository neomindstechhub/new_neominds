import React, { useState, useRef, useCallback } from "react";

const teamMembers = [
  {
    name: "Shaik Ali Asgar",
    role: "Founder & Lead AI Engineer",
    description:
      "Visionary leader building the future of AI education. Passionate about transforming careers through real-world AI training and production engineering standards.",
    image: "/images/ali asgar.png",
    expertise: ["Multi-Agent AI", "LangGraph", "RAG Systems"],
    linkedin: "https://www.linkedin.com/in/shaik-asgar/",
  },
  {
    name: "Mohd Abdul Khadar",
    role: "Co-Founder & AI Engineer",
    description:
      "Active AI engineer building production systems daily. Teaching exactly what companies need right now — not theory, but shipped code.",
    image: "/images/Mohd Abdul Khadar.png",
    expertise: ["LLM Fine-tuning", "Claude API", "n8n Automations"],
    linkedin: "https://www.linkedin.com/in/abdul-khadarrrrrr/",
  },
  {
    name: "Syeda Sidrah Fatima",
    role: "CEO & Growth Lead",
    description:
      "Strategic leader steering NeoMinds product vision, operations, and strategic industry partnerships for student career advancement.",
    image: "/images/sidrah.jpeg",
    expertise: ["AI Strategy", "Growth Ops", "Partnerships"],
    linkedin: "https://www.linkedin.com/in/syeda-sidrah-fatima-017014235/",
  },
  {
    name: "Kulsum Moosvi",
    role: "AI Project Manager",
    description:
      "Expert in managing AI projects from concept to deployment. Ensures every student works on real, impactful projects with measurable outcomes.",
    image: "/images/Madeeha Fatima Juhi.png",
    expertise: ["Agile AI", "Sprint Planning", "Client Delivery"],
    linkedin: "https://www.linkedin.com/company/neomindstechhub/",
  },
  {
    name: "Zainab Fatima",
    role: "AI Product Manager",
    description:
      "Product strategist shaping AI solutions from the ground up. Guides students in building products that solve real business problems at scale.",
    image: "/images/Safura Siddiqa.png",
    expertise: ["AI Product Strategy", "MCP", "AutoGen"],
    linkedin: "https://www.linkedin.com/company/neomindstechhub/",
  },
  {
    name: "Mohd Abdul Rahman",
    role: "AI Business Analyst",
    description:
      "Expert in translating business requirements into AI solutions. Guides students in data analysis and implementing AI strategies that drive measurable value.",
    image: "/images/Mohd Abdul Rahman.png",
    expertise: ["Data Analytics", "BI Tools", "AI Strategy"],
    linkedin: "https://www.linkedin.com/company/neomindstechhub/",
  },
  {
    name: "Mohammed Junaid",
    role: "AI Digital Marketing Analyst",
    description:
      "Marketing lead, SEO analyst, and campaign expert. Drives digital marketing strategies and helps students master AI-powered content creation.",
    image: "/images/Ahmed Basuleman.png",
    expertise: ["AI Content", "SEO Analytics", "Campaign AI"],
    linkedin: "https://www.linkedin.com/company/neomindstechhub/",
  },
];

// Triple the array so the marquee has plenty of runway before the CSS loop
const duplicatedMembers = [...teamMembers, ...teamMembers, ...teamMembers];

export default function TeamCarousel() {
  const [isPaused, setIsPaused] = useState(false);
  const [flippedKey, setFlippedKey] = useState<string | null>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleResume = useCallback((delay = 6000) => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      setFlippedKey(null);
      setIsPaused(false);
    }, delay);
  }, []);

  const handleCardClick = useCallback((key: string) => {
    if (flippedKey === key) {
      // Second tap — unflip and resume
      setFlippedKey(null);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      setTimeout(() => setIsPaused(false), 400);
    } else {
      // First tap — pause and flip
      setIsPaused(true);
      setFlippedKey(key);
      scheduleResume(6000);
    }
  }, [flippedKey, scheduleResume]);

  return (
    <div
      className="tc-root"
      onMouseEnter={() => { if (!flippedKey) setIsPaused(true); }}
      onMouseLeave={() => { if (!flippedKey) setIsPaused(false); }}
    >
      <style>{`
        .tc-root {
          width: 100%;
          overflow: hidden;
          /* Edge fade masks */
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 8%,
            black 92%,
            transparent 100%
          );
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 8%,
            black 92%,
            transparent 100%
          );
        }

        /* ── Track — marquee ── */
        .tc-track {
          display: flex;
          gap: 1.25rem;
          width: max-content;
          padding: 3rem 0 3.5rem;
          /* Animate leftward by exactly 1/3 of the total (one copy) */
          animation: tc-marquee 36s linear infinite;
        }
        .tc-track.paused {
          animation-play-state: paused;
        }

        @keyframes tc-marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }

        /* ── Card slot ── */
        .team-item {
          flex-shrink: 0;
          width: 260px;
          height: 400px;
          cursor: pointer;
          perspective: 1400px;
          opacity: 0.55;
          transform: scale(0.93);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        @media (max-width: 640px) {
          .team-item { width: 220px; height: 360px; }
        }
        .team-item:hover {
          opacity: 1;
          transform: scale(1);
        }

        /* ── Flip container ── */
        .tc-flip {
          width: 100%; height: 100%;
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 20px;
        }
        .tc-flip.flipped { transform: rotateY(180deg); }

        /* ── Shared face ── */
        .tc-front, .tc-back {
          position: absolute; inset: 0;
          border-radius: 20px;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          overflow: hidden;
        }

        /* ══ FRONT ══ */
        .tc-front { background: #111; }

        .tc-photo {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          transition: transform 0.6s ease;
          user-select: none;
          -webkit-user-drag: none;
        }
        .team-item:hover .tc-photo { transform: scale(1.04); }

        .tc-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0) 35%,
            rgba(0,0,0,0.25) 55%,
            rgba(0,0,0,0.82) 78%,
            rgba(0,0,0,0.97) 100%
          );
          pointer-events: none;
        }

        .tc-identity {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 0 22px 20px;
        }

        /* Blue accent line — shows on hover */
        .tc-accent-line {
          width: 0;
          height: 1.5px;
          background: #60a5fa;
          border-radius: 1px;
          margin-bottom: 10px;
          transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.1s;
        }
        .team-item:hover .tc-accent-line { width: 32px; }

        .tc-name {
          font-size: clamp(15px, 2.6vw, 18px);
          font-weight: 800;
          color: #fff;
          margin: 0 0 4px;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }
        .tc-role {
          font-size: clamp(9px, 1.4vw, 10.5px);
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(96,165,250,0.9);
          margin: 0;
        }

        .tc-hint {
          position: absolute;
          top: 14px; right: 16px;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .team-item:hover .tc-hint { opacity: 1; }

        /* ══ BACK ══ */
        .tc-back {
          transform: rotateY(180deg);
          background: #0a0a10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 28px 24px;
          gap: 0;
        }

        .tc-back::before {
          content: '';
          position: absolute; top: 0; left: 20%; right: 20%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(96,165,250,0.6), transparent);
        }

        .tc-back-avatar {
          width: 68px; height: 68px;
          border-radius: 50%;
          overflow: hidden;
          margin-bottom: 16px;
          flex-shrink: 0;
          position: relative;
        }
        .tc-back-avatar::after {
          content: '';
          position: absolute; inset: 0;
          border-radius: 50%;
          box-shadow: inset 0 0 0 1.5px rgba(96,165,250,0.5), 0 0 14px rgba(96,165,250,0.18);
        }
        .tc-back-avatar img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: center top;
          user-select: none; -webkit-user-drag: none;
        }

        .tc-back-name {
          font-size: clamp(14px, 2.4vw, 16px);
          font-weight: 800;
          color: #fff;
          margin: 0 0 4px;
          letter-spacing: -0.02em;
          text-align: center;
        }
        .tc-back-role {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: rgba(96,165,250,0.85);
          margin: 0 0 18px;
          text-align: center;
        }

        .tc-back-divider {
          width: 24px; height: 1px;
          background: rgba(96,165,250,0.3);
          margin-bottom: 16px;
        }

        .tc-back-bio {
          font-size: clamp(11px, 1.8vw, 12px);
          color: rgba(255,255,255,0.5);
          line-height: 1.65;
          text-align: center;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: 18px;
        }

        .tc-tags {
          display: flex; flex-wrap: wrap;
          gap: 5px; justify-content: center;
        }
        .tc-tag {
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 3px 9px;
          border-radius: 999px;
          background: rgba(96,165,250,0.06);
          border: 1px solid rgba(96,165,250,0.2);
          color: rgba(96,165,250,0.6);
        }

        .tc-back-close {
          position: absolute;
          bottom: 12px;
          font-size: 8px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.15);
        }
      `}</style>

      <div className={`tc-track${isPaused ? " paused" : ""}`}>
        {duplicatedMembers.map((member, index) => {
          const key = `${member.name}-${index}`;
          const isFlipped = flippedKey === key;

          return (
            <div
              key={key}
              className="team-item"
              onClick={() => handleCardClick(key)}
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            >
              <div className={`tc-flip${isFlipped ? " flipped" : ""}`}>

                {/* ── FRONT ── */}
                <div className="tc-front">
                  <img
                    className="tc-photo"
                    src={encodeURI(member.image)}
                    alt={member.name}
                    loading="lazy"
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    onError={(e) => { (e.target as HTMLImageElement).src = "/images/only-logo.png"; }}
                  />
                  <div className="tc-overlay" />
                  <span className="tc-hint">flip ↩</span>
                  <div className="tc-identity">
                    <div className="tc-accent-line" />
                    <p className="tc-name">{member.name}</p>
                    <p className="tc-role">{member.role}</p>
                  </div>
                </div>

                {/* ── BACK ── */}
                <div className="tc-back">
                  <div className="tc-back-avatar">
                    <img
                      src={encodeURI(member.image)}
                      alt={member.name}
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      onError={(e) => { (e.target as HTMLImageElement).src = "/images/only-logo.png"; }}
                    />
                  </div>
                  <p className="tc-back-name">{member.name}</p>
                  <p className="tc-back-role">{member.role}</p>
                  <div className="tc-back-divider" />
                  <p className="tc-back-bio">{member.description}</p>
                  <div className="tc-tags">
                    {member.expertise.map((tag) => (
                      <span key={tag} className="tc-tag">{tag}</span>
                    ))}
                  </div>
                  <span className="tc-back-close">tap to close</span>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
