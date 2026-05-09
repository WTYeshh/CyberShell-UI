import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const neonColor = isDark ? "#f97316" : "#c2410c";
  const textColor = isDark ? "#e5e7eb" : "#1f2937";

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        background: isDark
          ? "rgba(8, 8, 8, 0.88)"
          : "rgba(248, 248, 248, 0.88)",
        borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}`,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo - Cyberpunk Style */}
        <a
          href="#home"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            textDecoration: "none",
            position: "relative",
          }}
        >
          {/* Animated hexagon background */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{
              position: "relative",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                border: `1.5px solid ${neonColor}66`,
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                boxShadow: isDark ? `0 0 12px ${neonColor}44, inset 0 0 8px ${neonColor}22` : `0 0 8px ${neonColor}33`,
                background: isDark
                  ? `linear-gradient(135deg, ${neonColor}15, transparent)`
                  : `linear-gradient(135deg, ${neonColor}10, transparent)`,
              }}
            />
            <motion.span
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{
                fontFamily: "'Orbitron', monospace",
                fontSize: "13px",
                fontWeight: 800,
                color: neonColor,
                textShadow: isDark ? `0 0 8px ${neonColor}` : "none",
                letterSpacing: "1px",
                position: "relative",
                zIndex: 1,
              }}
            >
              AL
            </motion.span>
          </motion.div>

          {/* Terminal-style brackets */}
          <div
            style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "16px",
              color: neonColor,
              opacity: 0.7,
              letterSpacing: "1px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <span style={{ textShadow: isDark ? `0 0 6px ${neonColor}66` : "none" }}>{"</"}</span>
            <span
              style={{
                fontFamily: "'Orbitron', monospace",
                fontSize: "11px",
                letterSpacing: "2px",
                opacity: 0.8,
              }}
            >
              DEV
            </span>
            <span style={{ textShadow: isDark ? `0 0 6px ${neonColor}66` : "none" }}>{">"}</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
          }}
          className="hidden md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "13px",
                color: isDark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.55)",
                textDecoration: "none",
                letterSpacing: "1.5px",
                transition: "color 0.3s, text-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = neonColor;
                (e.target as HTMLElement).style.textShadow = `0 0 8px ${neonColor}`;
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = isDark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.55)";
                (e.target as HTMLElement).style.textShadow = "none";
              }}
            >
              {link.label.toUpperCase()}
            </a>
          ))}

          {/* Theme Toggle */}
          <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} neonColor={neonColor} />
        </div>

        {/* Mobile: Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }} className="flex md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: neonColor,
              padding: "4px",
            }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              overflow: "hidden",
              background: isDark ? "rgba(8,8,8,0.97)" : "rgba(248,248,248,0.97)",
              borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}`,
            }}
          >
            <div style={{ padding: "16px 24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: "14px",
                    color: isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.6)",
                    textDecoration: "none",
                    letterSpacing: "2px",
                  }}
                >
                  {link.label.toUpperCase()}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function ThemeToggle({
  isDark,
  toggleTheme,
  neonColor,
}: {
  isDark: boolean;
  toggleTheme: () => void;
  neonColor: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={toggleTheme}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Toggle theme"
      style={{
        position: "relative",
        width: "60px",
        height: "28px",
        background: isDark
          ? `linear-gradient(135deg, rgba(249,115,22,${hovered ? '0.2' : '0.12'}), rgba(249,115,22,${hovered ? '0.1' : '0.06'}))`
          : `linear-gradient(135deg, rgba(194,65,12,${hovered ? '0.18' : '0.1'}), rgba(194,65,12,${hovered ? '0.08' : '0.04'}))`,
        border: `1.5px solid ${hovered ? neonColor : neonColor + '44'}`,
        borderRadius: "999px",
        cursor: "pointer",
        transition: "all 0.35s ease",
        padding: 0,
        outline: "none",
        boxShadow: isDark
          ? hovered ? `0 0 16px ${neonColor}55, inset 0 0 8px ${neonColor}22` : `0 0 8px ${neonColor}22`
          : hovered ? `0 0 12px ${neonColor}33` : "none",
        transform: hovered ? "scale(1.05)" : "scale(1)",
      }}
    >
      <motion.div
        animate={{ x: isDark ? 34 : 4 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={{
          position: "absolute",
          top: "3px",
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${neonColor}, ${isDark ? '#fb923c' : '#ea580c'})`,
          boxShadow: `0 0 12px ${neonColor}88, 0 2px 8px rgba(0,0,0,0.3)`,
        }}
      />
      <span
        style={{
          position: "absolute",
          left: "8px",
          top: "50%",
          fontSize: "11px",
          opacity: isDark ? 0.3 : 1,
          transition: "opacity 0.35s, transform 0.35s",
          transform: isDark ? "translateY(-50%) scale(0.9)" : "translateY(-50%) scale(1)",
        }}
      >
        ☀
      </span>
      <span
        style={{
          position: "absolute",
          right: "8px",
          top: "50%",
          fontSize: "11px",
          opacity: isDark ? 1 : 0.3,
          transition: "opacity 0.35s, transform 0.35s",
          transform: isDark ? "translateY(-50%) scale(1)" : "translateY(-50%) scale(0.9)",
        }}
      >
        ☽
      </span>
    </button>
  );
}