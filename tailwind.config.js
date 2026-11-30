/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // لابتوب بشاشة قصيرة (أو تكبير 125%): بنضغط الهيرو لحتى تبين الأعمال من تحت
      screens: { short: { raw: "(min-width: 768px) and (max-height: 820px)" } },
      colors: {
        bg: "#0A0E1A",
        card: "#151A30",
        line: "rgba(255,255,255,0.08)",
        primary: { DEFAULT: "#4F46E5", hover: "#5B53F0", soft: "rgba(79,70,229,0.16)" },
        sky: { brand: "#1BA3E0" },
        muted: "#A0A6BF",
      },
      fontFamily: { sans: ['"Thmanyah Sans"', "sans-serif"] },
      boxShadow: {
        glow: "0 10px 40px -10px rgba(79,70,229,0.55)",
        card: "0 20px 50px -24px rgba(0,0,0,0.6)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(50%)" } },
        "marquee-rev": { from: { transform: "translateX(50%)" }, to: { transform: "translateX(0)" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-rev": "marquee-rev 40s linear infinite",
      },
    },
  },
  plugins: [],
};
