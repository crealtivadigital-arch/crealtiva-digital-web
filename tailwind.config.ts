import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: "#159AA2",
          dark: "#0d7880",
          light: "#e8f7f8",
        },
        magenta: {
          DEFAULT: "#EA1B7E",
          light: "#E758A5",
        },
        navy: {
          DEFAULT: "#1A1A2E",
        },
        green: {
          deep: "#005C53",
          DEFAULT: "#086A61",
        },
        cream: "#F1F1F1",
      },
      fontFamily: {
        display: ["var(--font-sansation)", "sans-serif"],
        grotesk: ["var(--font-montserrat)", "sans-serif"],
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
      // Sombras teñidas de navy, en dos capas: contacto + ambiente
      boxShadow: {
        depth: "0 1px 2px rgb(26 26 46 / 0.05), 0 16px 32px -18px rgb(26 26 46 / 0.22)",
        lift: "0 2px 4px rgb(26 26 46 / 0.05), 0 30px 50px -22px rgb(13 120 128 / 0.42)",
      },
      borderRadius: {
        input: "8px",
        card: "14px",
        block: "22px",
      },
    },
  },
  plugins: [],
};
export default config;
