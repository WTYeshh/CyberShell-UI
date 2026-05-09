import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import gridTexture from "figma:asset/3eeecd01b1483a50a4bfc057d0da703c636a4127.png";

interface ProjectsProps {
  isDark: boolean;
}

/**
 * ============================================================================
 * 🛠️ TO EDIT PROJECTS:
 * Modify the `projects` array below to add, remove, or update your projects.
 * 
 * HOW TO ADD A NEW PROJECT:
 * Copy and paste the template below into the array, then fill in your details:
 * 
 *  {
 *    id: 5, // Make sure this is a unique number
 *    title: "YOUR_PROJECT_TITLE",
 *    subtitle: "Short description or category",
 *    description: "Detailed description of what the project does.",
 *    tech: ["Tech1", "Tech2", "Tech3"],
 *    image: "URL_TO_YOUR_IMAGE", // e.g. "https://unsplash.com/..."
 *    status: "COMPLETED", // or "IN PROGRESS"
 *    accent: "#f97316", // Hex color code for the accent
 *  },
 * ============================================================================
 */
const projects = [
  {
    id: 1,
    title: "Breach Protocol",
    subtitle: "Vulnerability Assessment",
    description:
      "Identified and patched critical zero-day vulnerabilities in a major financial network for XYZ Company, preventing potential data leaks for over 5M users.",
    tech: ["Metasploit", "Burp Suite", "Wireshark", "Python"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.1.0&auto=format&fit=crop&w=1080&q=80", // Cybersecurity / Hacker theme
    status: "COMPLETED",
    accent: "#f97316",
  },
  {
    id: 2,
    title: "Ghost Network",
    subtitle: "Encrypted Comm System",
    description:
      "Developed a peer-to-peer, end-to-end encrypted messaging platform that bypasses traditional surveillance techniques. Implemented custom RSA/AES hybrid encryption.",
    tech: ["Cryptography", "P2P", "Rust", "Security Audit"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.1.0&auto=format&fit=crop&w=1080&q=80", // Encryption / Code theme
    status: "IN PROGRESS",
    accent: "#fb923c",
  },
  {
    id: 3,
    title: "Shadow Audit",
    subtitle: "Automated Pen-Testing",
    description:
      "Built an automated suite of penetration testing tools used by the security team at XYZ to scan decentralized applications for smart contract vulnerabilities.",
    tech: ["Solidity", "Go", "Docker", "CI/CD"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?ixlib=rb-4.1.0&auto=format&fit=crop&w=1080&q=80", // Server / Security theme
    status: "COMPLETED",
    accent: "#f97316",
  },
  {
    id: 4,
    title: "Dark-Net Monitor",
    subtitle: "Threat Intelligence",
    description:
      "Created a real-time monitoring system that scrapes dark-web forums for mentions of XYZ assets, providing early warning alerts for targeted phishing campaigns.",
    tech: ["Scraping", "NLP", "ELK Stack", "OSINT"],
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.1.0&auto=format&fit=crop&w=1080&q=80", // Dark web / Matrix theme
    status: "IN PROGRESS",
    accent: "#fb923c",
  },
];

export function Projects({ isDark }: ProjectsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-60px" });

  const neonColor = isDark ? "#f97316" : "#c2410c";
  const textColor = isDark ? "#e5e7eb" : "#1a1a1a";
  const subColor = isDark ? "#a0a0a0" : "#555555";
  const bgColor = isDark ? "#080808" : "#f8f8f8";

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "120px 24px",
        backgroundColor: bgColor,
      }}
    >
      {/* Grid texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${gridTexture})`,
          backgroundSize: "220px auto",
          backgroundRepeat: "repeat",
          opacity: isDark ? 0.7 : 0.3,
          pointerEvents: "none",
          filter: isDark ? "none" : "invert(1)",
        }}
      />
      {/* Animated CSS grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: isDark
            ? `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
               linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`
            : `linear-gradient(rgba(0,0,0,0.12) 1px, transparent 1px),
               linear-gradient(90deg, rgba(0,0,0,0.12) 1px, transparent 1px)`,
          backgroundSize: "18px 18px",
          pointerEvents: "none",
          animation: "gridDrift 20s linear infinite",
        }}
      />
      {/* BG accent */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "500px",
          height: "500px",
          background: isDark
            ? "radial-gradient(circle at bottom left, rgba(249,115,22,0.05) 0%, transparent 60%)"
            : "radial-gradient(circle at bottom left, rgba(194,65,12,0.03) 0%, transparent 60%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "72px" }}
        >
          <div
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "12px",
              color: neonColor,
              letterSpacing: "4px",
              marginBottom: "12px",
              opacity: 0.7,
            }}
          >
            &gt; SELECTED_WORKS
          </div>
          <h2
            style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: "clamp(24px, 5vw, 40px)",
              fontWeight: 700,
              margin: 0,
              letterSpacing: "2px",
              display: "inline-flex",
              gap: "0.15em",
            }}
          >
            {"PROJECTS".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.05, ease: "easeOut" }}
                style={{
                  display: "inline-block",
                  color: i >= 3 && i <= 5 ? neonColor : textColor,
                  textShadow: (i >= 3 && i <= 5) && isDark ? `0 0 20px ${neonColor}, 0 0 40px ${neonColor}55` : "none",
                }}
              >
                {char}
              </motion.span>
            ))}
          </h2>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              isDark={isDark}
              neonColor={neonColor}
              textColor={textColor}
              subColor={subColor}
              delay={i * 0.12}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  isDark,
  neonColor,
  textColor,
  subColor,
  delay,
  isInView,
}: {
  project: (typeof projects)[0];
  isDark: boolean;
  neonColor: string;
  textColor: string;
  subColor: string;
  delay: number;
  isInView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  const cardBg = isDark
    ? hovered
      ? "rgba(249,115,22,0.06)"
      : "rgba(255,255,255,0.02)"
    : hovered
    ? "rgba(194,65,12,0.06)"
    : "rgba(0,0,0,0.03)";

  const borderColor = hovered
    ? `${neonColor}66`
    : isDark
    ? "rgba(249,115,22,0.1)"
    : "rgba(194,65,12,0.1)";

  const boxShadow = hovered
    ? isDark
      ? `0 0 30px ${neonColor}22, 0 8px 32px rgba(0,0,0,0.4)`
      : `0 0 20px ${neonColor}18, 0 8px 24px rgba(0,0,0,0.12)`
    : isDark
    ? "0 2px 16px rgba(0,0,0,0.3)"
    : "0 2px 12px rgba(0,0,0,0.06)";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: cardBg,
        border: `1px solid ${borderColor}`,
        borderRadius: "8px",
        overflow: "hidden",
        transition: "all 0.35s ease",
        boxShadow,
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        cursor: "pointer",
      }}
    >
      {/* Image */}
      <div
        style={{
          position: "relative",
          height: "220px",
          overflow: "hidden",
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.5s ease, filter 0.3s",
            transform: hovered ? "scale(1.08)" : "scale(1.0)",
            filter: isDark ? "brightness(0.6)" : "brightness(0.85)",
          }}
        />
        {/* Overlay gradient */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to bottom, transparent 40%, ${
              isDark ? "#0a0a0f" : "#f5f3f0"
            }bb 100%)`,
          }}
        />
        {/* Status badge */}
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "10px",
            color: neonColor,
            background: isDark ? "rgba(10,10,15,0.85)" : "rgba(245,243,240,0.9)",
            border: `1px solid ${neonColor}44`,
            padding: "4px 10px",
            borderRadius: "3px",
            letterSpacing: "1px",
          }}
        >
          {project.status}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "24px" }}>
        <div
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "11px",
            color: neonColor,
            letterSpacing: "2px",
            marginBottom: "6px",
            opacity: 0.7,
          }}
        >
          {project.subtitle.toUpperCase()}
        </div>
        <h3
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: "18px",
            fontWeight: 700,
            color: hovered ? neonColor : textColor,
            margin: "0 0 12px 0",
            letterSpacing: "1px",
            transition: "color 0.3s",
            textShadow: hovered && isDark ? `0 0 10px ${neonColor}66` : "none",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "13px",
            color: subColor,
            lineHeight: 1.7,
            margin: "0 0 20px 0",
          }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
          {project.tech.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "10px",
                color: subColor,
                background: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
                border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.08)",
                padding: "3px 10px",
                borderRadius: "3px",
                letterSpacing: "0.5px",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "11px",
              color: neonColor,
              background: "none",
              border: `1px solid ${neonColor}44`,
              padding: "7px 16px",
              borderRadius: "3px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              letterSpacing: "1px",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = neonColor;
              (e.currentTarget as HTMLElement).style.boxShadow = `0 0 8px ${neonColor}44`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = `${neonColor}44`;
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <Github size={12} />
            CODE
          </button>
          <button
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "11px",
              color: subColor,
              background: "none",
              border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.08)",
              padding: "7px 16px",
              borderRadius: "3px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              letterSpacing: "1px",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = neonColor;
              (e.currentTarget as HTMLElement).style.borderColor = `${neonColor}44`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = subColor;
              (e.currentTarget as HTMLElement).style.borderColor = isDark
                ? "rgba(255,255,255,0.08)"
                : "rgba(0,0,0,0.08)";
            }}
          >
            <ExternalLink size={12} />
            DEMO
          </button>
        </div>
      </div>
    </motion.div>
  );
}