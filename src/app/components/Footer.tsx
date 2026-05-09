import gridTexture from "figma:asset/3eeecd01b1483a50a4bfc057d0da703c636a4127.png";

interface FooterProps {
  isDark: boolean;
}

export function Footer({ isDark }: FooterProps) {
  const neonColor = isDark ? "#f97316" : "#c2410c";
  const subColor = isDark ? "#3d3d3d" : "#aaaaaa";
  const bgColor = isDark ? "#080808" : "#f8f8f8";
  const borderColor = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";

  return (
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        background: bgColor,
        borderTop: `1px solid ${borderColor}`,
        padding: "32px 24px",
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
          opacity: isDark ? 0.4 : 0.25,
          pointerEvents: "none",
          filter: isDark ? "none" : "invert(1)",
        }}
      />
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: "14px",
            fontWeight: 700,
            color: neonColor,
            letterSpacing: "3px",
            textShadow: isDark ? `0 0 8px ${neonColor}55` : "none",
          }}
        >
          AL
        </div>

        <div
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "12px",
            color: subColor,
            letterSpacing: "1px",
          }}
        >
          © 2026 Alexander · Built with{" "}
          <span style={{ color: neonColor, opacity: 0.7 }}>♥</span>
          {" "}& curiosity
        </div>

        <div
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "11px",
            color: subColor,
            letterSpacing: "1px",
            opacity: 0.6,
          }}
        >
          SEC-OPS · HACKER · 2026
        </div>
      </div>
    </footer>
  );
}