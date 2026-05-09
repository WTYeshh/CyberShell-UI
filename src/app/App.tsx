import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => setIsDark((prev) => !prev);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => { document.documentElement.style.scrollBehavior = ""; };
  }, []);

  useEffect(() => {
    document.body.style.background = isDark ? "#080808" : "#f8f8f8";
    document.body.style.transition = "background 0.4s ease";
    document.body.style.margin = "0";
    document.body.style.padding = "0";
  }, [isDark]);

  return (
    <div style={{ fontFamily: "'Share Tech Mono', monospace", overflowX: "hidden" }}>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <Hero isDark={isDark} />
      <About isDark={isDark} />
      <Projects isDark={isDark} />
      <Contact isDark={isDark} />
      <Footer isDark={isDark} />

      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        /* Grid drift animation */
        @keyframes gridDrift {
          0%   { background-position: 0px 0px; }
          100% { background-position: 18px 18px; }
        }

        /* Cursor blink */
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${isDark ? "#080808" : "#f8f8f8"}; }
        ::-webkit-scrollbar-thumb {
          background: ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)"};
          border-radius: 999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: ${isDark ? "rgba(249,115,22,0.4)" : "rgba(194,65,12,0.35)"};
        }

        /* Text selection */
        ::selection {
          background: ${isDark ? "rgba(249,115,22,0.25)" : "rgba(194,65,12,0.2)"};
          color: ${isDark ? "#f97316" : "#c2410c"};
        }
      `}</style>
    </div>
  );
}
