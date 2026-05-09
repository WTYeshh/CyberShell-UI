import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import gridTexture from "figma:asset/3eeecd01b1483a50a4bfc057d0da703c636a4127.png";

interface AboutProps {
  isDark: boolean;
}

/**
 * ============================================================================
 * 🛠️ DEVELOPER GUIDE: ABOUT SECTION
 * ============================================================================
 * 
 * 1. EDIT SKILLS: Modify the `skills` array below.
 * 2. EDIT BIO: Scroll down to find "TO EDIT BIOGRAPHY" comments.
 * 3. EDIT IMAGE: Find the ImageWithFallback component to change your photo.
 * ============================================================================
 */
const skills = [
  "Penetration Testing", "Exploit Dev", "Network Security", "Reverse Engineering",
  "Cryptography", "Blockchain Auditing", "Python / Bash", "Social Engineering",
  "Digital Forensics", "Malware Analysis", "Cloud Security", "OSINT",
];

export function About({ isDark }: AboutProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-80px" });

  const neonColor = isDark ? "#f97316" : "#c2410c";
  const textColor = isDark ? "#e5e7eb" : "#1a1a1a";
  const subColor = isDark ? "#a0a0a0" : "#555555";
  const bgColor = isDark ? "#0a0a0a" : "#f2f2f2";
  const cardBg = isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)";
  const borderColor = isDark ? "rgba(249,115,22,0.12)" : "rgba(194,65,12,0.12)";

  return (
    <section
      id="about"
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
          opacity: isDark ? 0.6 : 0.3,
          pointerEvents: "none",
          filter: isDark ? "none" : "invert(1)",
        }}
      />
      {/* CSS grid overlay with drift */}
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
          animation: "gridDrift 16s linear infinite",
        }}
      />
      {/* Decorative corner accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "400px",
          height: "400px",
          background: isDark
            ? "radial-gradient(circle at top right, rgba(249,115,22,0.05) 0%, transparent 60%)"
            : "radial-gradient(circle at top right, rgba(194,65,12,0.03) 0%, transparent 60%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        {/* Section header */}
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
            &gt; ABOUT_ME
          </div>
          <h2
            style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: "clamp(24px, 5vw, 40px)",
              fontWeight: 700,
              color: textColor,
              margin: 0,
              letterSpacing: "2px",
              display: "inline-flex",
              gap: "0.15em",
            }}
          >
            {"WHO AM I".split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.05, ease: "easeOut" }}
                style={{ display: "inline-block", whiteSpace: "pre" }}
              >
                {char}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.65, type: "spring", stiffness: 200 }}
              style={{
                color: neonColor,
                textShadow: isDark ? `0 0 20px ${neonColor}, 0 0 40px ${neonColor}66` : "none",
              }}
            >
              ?
            </motion.span>
          </h2>
        </motion.div>

        {/* Main content grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "60px",
            alignItems: "center",
          }}
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <div
              style={{
                position: "relative",
                width: "320px",
                height: "380px",
                flexShrink: 0,
              }}
            >
              {/* Corner brackets */}
              {["tl", "tr", "bl", "br"].map((corner) => (
                <div
                  key={corner}
                  style={{
                    position: "absolute",
                    width: "24px",
                    height: "24px",
                    ...(corner === "tl" ? { top: -6, left: -6, borderTop: `2px solid ${neonColor}`, borderLeft: `2px solid ${neonColor}` } : {}),
                    ...(corner === "tr" ? { top: -6, right: -6, borderTop: `2px solid ${neonColor}`, borderRight: `2px solid ${neonColor}` } : {}),
                    ...(corner === "bl" ? { bottom: -6, left: -6, borderBottom: `2px solid ${neonColor}`, borderLeft: `2px solid ${neonColor}` } : {}),
                    ...(corner === "br" ? { bottom: -6, right: -6, borderBottom: `2px solid ${neonColor}`, borderRight: `2px solid ${neonColor}` } : {}),
                    zIndex: 3,
                  }}
                />
              ))}

              {/* Glow behind image */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  boxShadow: isDark
                    ? `0 0 30px ${neonColor}22, inset 0 0 30px ${neonColor}08`
                    : `0 0 20px ${neonColor}18`,
                  borderRadius: "4px",
                  zIndex: 1,
                }}
              />

              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759661881353-5b9cc55e1cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2dyYW1tZXIlMjBjb2RpbmclMjBkYXJrJTIwcm9vbSUyMG5lb258ZW58MXx8fHwxNzc0ODQ4MjIyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Alexander"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "4px",
                  display: "block",
                  position: "relative",
                  zIndex: 2,
                  filter: isDark ? "brightness(0.9) contrast(1.05)" : "brightness(1.0)",
                }}
              />

              {/* Scan line overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: isDark
                    ? "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)"
                    : "none",
                  borderRadius: "4px",
                  zIndex: 3,
                  pointerEvents: "none",
                }}
              />
            </div>
          </motion.div>

          {/* Bio + Skills */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          >
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "14px",
                color: subColor,
                lineHeight: 2,
                marginBottom: "16px",
              }}
            >
              Hey! I'm{" "}
              <span style={{ color: neonColor }}>Alexander</span>, a 
              Cybersecurity Specialist and{" "}
              <span style={{ color: neonColor }}>Hacker</span> operating out of XYZ Company.
            </p>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "14px",
                color: subColor,
                lineHeight: 2,
                marginBottom: "16px",
              }}
            >
              I specialize in penetration testing, exploit development, and 
              building ultra-secure infrastructure. My work at XYZ involves 
              defending high-value digital assets and exploring the 
              vulnerabilities of the modern web. My motto: Break to Fix.
            </p>
            <p
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "14px",
                color: subColor,
                lineHeight: 2,
                marginBottom: "40px",
              }}
            >
              Currently researching zero-day exploits, blockchain security, 
              and neural-network based intrusion detection. Always scanning. 
              Always hacking. Always evolving.
            </p>

            {/* Skill tags */}
            <div
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "12px",
                color: neonColor,
                letterSpacing: "3px",
                marginBottom: "16px",
                opacity: 0.7,
              }}
            >
              CORE EXPERTISE
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.04, duration: 0.3 }}
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: "12px",
                    color: neonColor,
                    border: `1px solid ${neonColor}44`,
                    padding: "6px 14px",
                    borderRadius: "3px",
                    background: cardBg,
                    letterSpacing: "1px",
                    transition: "all 0.3s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = neonColor;
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 0 8px ${neonColor}44`;
                    (e.currentTarget as HTMLElement).style.background = `${neonColor}10`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${neonColor}44`;
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    (e.currentTarget as HTMLElement).style.background = cardBg;
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}