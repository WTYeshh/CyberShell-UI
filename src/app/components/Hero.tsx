import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import gridTexture from "figma:asset/3eeecd01b1483a50a4bfc057d0da703c636a4127.png";

interface HeroProps {
  isDark: boolean;
}

/**
 * ============================================================================
 * 🛠️ DEVELOPER GUIDE: HERO SECTION
 * ============================================================================
 * 
 * 1. EDIT NAME: Change FULL_NAME constant.
 * 2. EDIT SPEED: Adjust TYPING_SPEED (lower is faster).
 * 3. EDIT CONTENT: Scroll down to find "TO EDIT SUBTITLE" and "TO EDIT BIOGRAPHY".
 */
const FULL_NAME = "ALEXANDER";
const TYPING_SPEED = 110; 
const CURSOR_BLINK_DELAY = 400; 

export function Hero({ isDark }: HeroProps) {
  const [displayText, setDisplayText] = useState("");
  const [typingDone, setTypingDone] = useState(false);

  const neonColor = isDark ? "#f97316" : "#c2410c";
  const subColor = isDark ? "#a0a0a0" : "#555555";
  const textColor = isDark ? "#e5e7eb" : "#1a1a1a";

  // Typing effect
  useEffect(() => {
    setDisplayText("");
    setTypingDone(false);
    let i = 0;
    const delay = setTimeout(() => {
      const timer = setInterval(() => {
        i++;
        setDisplayText(FULL_NAME.slice(0, i));
        if (i >= FULL_NAME.length) {
          clearInterval(timer);
          setTimeout(
            () => setTypingDone(true),
            CURSOR_BLINK_DELAY,
          );
        }
      }, TYPING_SPEED);
      return () => clearInterval(timer);
    }, 600);
    return () => clearTimeout(delay);
  }, []);

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        paddingTop: "64px",
        // Grid texture base color
        backgroundColor: isDark ? "#080808" : "#f8f8f8",
      }}
    >
      {/* Grid texture layer - uses imported image as base + CSS grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${gridTexture})`,
          backgroundSize: isDark ? "220px auto" : "220px auto",
          backgroundRepeat: "repeat",
          opacity: isDark ? 1 : 0.35,
          pointerEvents: "none",
          filter: isDark ? "none" : "invert(1)",
        }}
      />

      {/* Animated CSS fine grid overlay */}
      <div
        className="grid-anim"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: isDark
            ? `linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px),
               linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)`
            : `linear-gradient(rgba(0,0,0,0.15) 1px, transparent 1px),
               linear-gradient(90deg, rgba(0,0,0,0.15) 1px, transparent 1px)`,
          backgroundSize: "18px 18px",
          pointerEvents: "none",
          animation: "gridDrift 12s linear infinite",
        }}
      />

      {/* Subtle vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isDark
            ? "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)"
            : "radial-gradient(ellipse at center, transparent 40%, rgba(248,248,248,0.7) 100%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Center glow orb */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px",
          height: "500px",
          background: isDark
            ? "radial-gradient(ellipse, rgba(249,115,22,0.07) 0%, transparent 65%)"
            : "radial-gradient(ellipse, rgba(194,65,12,0.05) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Main content */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          textAlign: "center",
          padding: "0 24px",
          maxWidth: "960px",
          width: "100%",
        }}
      >
        {/* Terminal prefix */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "12px",
            color: neonColor,
            letterSpacing: "4px",
            marginBottom: "28px",
            opacity: 0.75,
          }}
        >
          &gt; HELLO, WORLD_
        </motion.div>

        {/* TYPING NAME */}
        <h1
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: "clamp(38px, 10vw, 92px)",
            fontWeight: 900,
            color: isDark ? "#ffffff" : "#0a0a0a",
            margin: "0 0 8px 0",
            letterSpacing: "6px",
            lineHeight: 1.05,
            textShadow: isDark
              ? `0 0 30px rgba(255,255,255,0.15), 0 0 60px rgba(249,115,22,0.12)`
              : `0 0 20px rgba(0,0,0,0.08)`,
            minHeight: "1.15em",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0,
          }}
        >
          <span>{displayText}</span>
          {/* Blinking cursor */}
          <span
            style={{
              display: "inline-block",
              width: "clamp(3px, 0.6vw, 5px)",
              height: "0.85em",
              background: neonColor,
              marginLeft: "4px",
              borderRadius: "1px",
              boxShadow: isDark
                ? `0 0 10px ${neonColor}, 0 0 20px ${neonColor}66`
                : `0 0 6px ${neonColor}88`,
              animation: typingDone
                ? "cursorBlink 1s step-end infinite"
                : "none",
              opacity: typingDone ? undefined : 1,
            }}
          />
        </h1>

        {/* Orange glow underline accent */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{
            scaleX: displayText.length / FULL_NAME.length,
            opacity: 1,
          }}
          transition={{ duration: 0.1 }}
          style={{
            height: "2px",
            background: `linear-gradient(90deg, transparent, ${neonColor}, transparent)`,
            boxShadow: `0 0 12px ${neonColor}66`,
            maxWidth: "480px",
            margin: "12px auto 0",
            borderRadius: "1px",
            transformOrigin: "center",
          }}
        />

        {/* 
          🛠️ TO EDIT SUBTITLE:
          Change the text below (e.g. "AI/ML Engineer", "Builder", etc.) 
        */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "clamp(12px, 2.2vw, 16px)",
            color: subColor,
            letterSpacing: "2px",
            marginTop: "28px",
            marginBottom: "20px",
          }}
        >
          Cybersecurity Specialist&nbsp;
          <span style={{ color: neonColor, opacity: 0.6 }}>
            |
          </span>
          &nbsp;Full-Stack Hacker&nbsp;
          <span style={{ color: neonColor, opacity: 0.6 }}>
            |
          </span>
          &nbsp;Core Dev at XYZ
        </motion.div>

        {/* 
          🛠️ TO EDIT BIOGRAPHY:
          Change the introductory paragraph text inside the <motion.p> tags below.
        */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.0 }}
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "clamp(12px, 1.8vw, 14px)",
            color: subColor,
            maxWidth: "540px",
            margin: "0 auto 48px",
            lineHeight: 1.85,
            opacity: 0.85,
          }}
        >
          Infiltrating the complex layers of the digital world —
          breaking systems to make them stronger, securing the 
          decentralized future, and writing code that lives 
          in the shadows of XYZ Company.
        </motion.p>

        {/* 
          🛠️ TO EDIT CALL-TO-ACTION BUTTONS:
          Change the "href" destination and the text (e.g. "VIEW PROJECTS").
        */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.2 }}
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <GlowButton
            href="#projects"
            isDark={isDark}
            neonColor={neonColor}
            primary
          >
            VIEW PROJECTS
          </GlowButton>
          <GlowButton
            href="#contact"
            isDark={isDark}
            neonColor={neonColor}
          >
            GET IN TOUCH
          </GlowButton>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8 }}
          style={{ marginTop: "72px" }}
        >
          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut",
            }}
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
            }}
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "9px",
                color: neonColor,
                letterSpacing: "3px",
                opacity: 0.5,
              }}
            >
              SCROLL
            </span>
            <div
              style={{
                width: "1px",
                height: "36px",
                background: `linear-gradient(to bottom, ${neonColor}88, transparent)`,
              }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function GlowButton({
  href,
  isDark,
  neonColor,
  primary = false,
  children,
}: {
  href: string;
  isDark: boolean;
  neonColor: string;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      style={{
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "12px",
        letterSpacing: "2.5px",
        padding: "13px 30px",
        borderRadius: "3px",
        border: `1px solid ${primary ? neonColor : isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)"}`,
        color: primary
          ? isDark
            ? "#0a0a0a"
            : "#ffffff"
          : isDark
            ? "#e5e7eb"
            : "#1a1a1a",
        background: primary
          ? neonColor
          : isDark
            ? "rgba(255,255,255,0.04)"
            : "rgba(0,0,0,0.04)",
        textDecoration: "none",
        display: "inline-block",
        transition: "all 0.3s ease",
        boxShadow: primary
          ? isDark
            ? `0 0 18px ${neonColor}44, 0 0 36px ${neonColor}18`
            : `0 0 10px ${neonColor}33`
          : "none",
        cursor: "pointer",
        backdropFilter: "blur(4px)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        if (primary) {
          el.style.boxShadow = `0 0 28px ${neonColor}88, 0 0 55px ${neonColor}33`;
          el.style.transform = "translateY(-3px)";
        } else {
          el.style.background = isDark
            ? "rgba(255,255,255,0.09)"
            : "rgba(0,0,0,0.09)";
          el.style.borderColor = isDark
            ? "rgba(255,255,255,0.5)"
            : "rgba(0,0,0,0.5)";
          el.style.transform = "translateY(-3px)";
          el.style.boxShadow = isDark
            ? "0 4px 20px rgba(0,0,0,0.5)"
            : "0 4px 16px rgba(0,0,0,0.12)";
        }
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(0)";
        if (primary) {
          el.style.boxShadow = isDark
            ? `0 0 18px ${neonColor}44, 0 0 36px ${neonColor}18`
            : `0 0 10px ${neonColor}33`;
        } else {
          el.style.background = isDark
            ? "rgba(255,255,255,0.04)"
            : "rgba(0,0,0,0.04)";
          el.style.borderColor = isDark
            ? "rgba(255,255,255,0.2)"
            : "rgba(0,0,0,0.2)";
          el.style.boxShadow = "none";
        }
      }}
    >
      {children}
    </a>
  );
}