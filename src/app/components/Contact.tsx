import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import gridTexture from "figma:asset/3eeecd01b1483a50a4bfc057d0da703c636a4127.png";

interface ContactProps {
  isDark: boolean;
}

/**
 * ============================================================================
 * 🛠️ DEVELOPER GUIDE: CONTACT SECTION
 * ============================================================================
 * 
 * 1. EDIT SOCIALS: Modify the `socialLinks` array below.
 * 2. EDIT ICONS: Import new icons from 'lucide-react' at the top.
 * 3. EDIT CONTENT: Scroll down to find the section paragraph text.
 * ============================================================================
 */
const socialLinks = [
  {
    label: "GitHub",
    handle: "@alexander",
    url: "https://github.com/alexander",
    description: "Check out my repos & contributions",
  },
  {
    label: "LinkedIn",
    handle: "Alexander",
    url: "https://linkedin.com/in/alexander",
    description: "Connect with me professionally",
  },
  {
    label: "Email",
    handle: "alexander@gmail.com",
    url: "mailto:alexander@gmail.com",
    description: "Drop me a message anytime",
  },
  {
    label: "VSCO",
    handle: "@alexander",
    url: "https://vsco.co/alexander",
    description: "Explore my photography portfolio",
  },
  {
    label: "Discord",
    handle: "alexander#0000",
    url: "https://discord.com/users/alexander",
    description: "Let's chat about secure ops & hacking",
  },
  {
    label: "Twitter",
    handle: "@alexander",
    url: "https://twitter.com/alexander",
    description: "Follow my thoughts & updates",
  },
  {
    label: "Instagram",
    handle: "@alexander",
    url: "https://instagram.com/alexander",
    description: "Daily life & behind the scenes",
  },
  {
    label: "Spotify",
    handle: "Alexander",
    url: "https://open.spotify.com/user/alexander",
    description: "Check out what I'm listening to",
  },
];

export function Contact({ isDark }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-60px" });

  const neonColor = isDark ? "#f97316" : "#c2410c";
  const textColor = isDark ? "#e5e7eb" : "#1a1a1a";
  const subColor = isDark ? "#a0a0a0" : "#555555";
  const bgColor = isDark ? "#0a0a0a" : "#f2f2f2";

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "120px 24px 80px",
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
          animation: "gridDrift 18s linear infinite",
        }}
      />
      {/* Center glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "500px",
          height: "300px",
          background: isDark
            ? "radial-gradient(ellipse, rgba(249,115,22,0.06) 0%, transparent 70%)"
            : "radial-gradient(ellipse, rgba(194,65,12,0.03) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "72px" }}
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
            &gt; REACH_OUT
          </div>
          <h2
            style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: "clamp(24px, 5vw, 40px)",
              fontWeight: 700,
              margin: "0 0 20px",
              letterSpacing: "2px",
              display: "flex",
              gap: "0.3em",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <span style={{ display: "inline-flex", gap: "0.15em" }}>
              {"LET'S".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
                  style={{ display: "inline-block", color: textColor, whiteSpace: "pre" }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span style={{ display: "inline-flex", gap: "0.15em" }}>
              {"CONNECT".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.05, ease: "easeOut" }}
                  style={{
                    display: "inline-block",
                    color: neonColor,
                    textShadow: isDark ? `0 0 20px ${neonColor}, 0 0 40px ${neonColor}66` : "none",
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h2>
          <p
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "14px",
              color: subColor,
              lineHeight: 1.8,
              maxWidth: "500px",
              margin: "0 auto",
            }}
          >
            Available for secure collaborations, security audits, 
            or discussing the latest in offensive/defensive 
            operations at XYZ. Use the secure channels below.
          </p>
        </motion.div>

        {/* Social cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
          {socialLinks.map((social, i) => (
            <SocialCard
              key={social.label}
              social={social}
              isDark={isDark}
              neonColor={neonColor}
              textColor={textColor}
              subColor={subColor}
              delay={i * 0.12}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{
            textAlign: "center",
            marginTop: "72px",
            paddingTop: "48px",
            borderTop: `1px solid ${isDark ? "rgba(249,115,22,0.1)" : "rgba(194,65,12,0.1)"}`,
          }}
        >
          <p
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "13px",
              color: subColor,
              letterSpacing: "1px",
              opacity: 0.6,
              fontStyle: "italic",
            }}
          >
            "The best way to predict the future is to exploit it."
          </p>
          <div
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "11px",
              color: neonColor,
              marginTop: "8px",
              letterSpacing: "2px",
              opacity: 0.5,
            }}
          >
            — [root@xyz-ops]
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialCard({
  social,
  isDark,
  neonColor,
  textColor,
  subColor,
  delay,
  isInView,
}: {
  social: (typeof socialLinks)[0];
  isDark: boolean;
  neonColor: string;
  textColor: string;
  subColor: string;
  delay: number;
  isInView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  const cardBg = isDark
    ? hovered ? "rgba(249,115,22,0.07)" : "rgba(255,255,255,0.02)"
    : hovered ? "rgba(194,65,12,0.06)" : "rgba(0,0,0,0.03)";

  return (
    <motion.a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "28px 24px",
        background: cardBg,
        border: `1px solid ${hovered ? neonColor + "55" : isDark ? "rgba(249,115,22,0.1)" : "rgba(194,65,12,0.1)"}`,
        borderRadius: "8px",
        textDecoration: "none",
        transition: "all 0.35s ease",
        boxShadow: hovered
          ? isDark ? `0 0 24px ${neonColor}22, 0 4px 24px rgba(0,0,0,0.3)` : `0 0 16px ${neonColor}15, 0 4px 16px rgba(0,0,0,0.08)`
          : isDark ? "0 2px 12px rgba(0,0,0,0.25)" : "0 2px 8px rgba(0,0,0,0.05)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        cursor: "pointer",
      }}
    >


      <div
        style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: "15px",
          fontWeight: 600,
          color: hovered ? neonColor : textColor,
          letterSpacing: "1px",
          marginBottom: "6px",
          transition: "color 0.3s",
        }}
      >
        {social.label}
      </div>
      <div
        style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "12px",
          color: neonColor,
          marginBottom: "10px",
          opacity: 0.7,
          letterSpacing: "0.5px",
        }}
      >
        {social.handle}
      </div>
      <div
        style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "12px",
          color: subColor,
          lineHeight: 1.6,
        }}
      >
        {social.description}
      </div>
    </motion.a>
  );
}