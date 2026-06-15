import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        text: "#111827",
        muted: "#6B7280",
        border: "#E5E7EB",
        line: "#E5E7EB",
        hairline: "#E5E7EB",
        panel: "#F8F5EF",
        background: "#F8F5EF",
        pearl: "#FFFFFF",
        surface: "#FFFFFF",
        brand: "#8A1538",
        primary: "#8A1538",
        primaryDark: "#5F0F2A",
        accent: "#C8A45D",
        accentGold: "#C8A45D",
        darktile: "#111827"
      }
    }
  },
  plugins: []
};

export default config;
