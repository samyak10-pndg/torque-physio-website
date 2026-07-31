import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { brand: { navy: "#002E87", dark: "#001D56", blue: "#2563EB", ink: "#0F172A", muted: "#64748B", mist: "#F8FAFC" } }, fontFamily: { display: ["var(--font-poppins)"], body: ["var(--font-inter)"] }, boxShadow: { soft: "0 20px 60px -25px rgba(0,46,135,.22)" } } },
  plugins: [],
};
export default config;
