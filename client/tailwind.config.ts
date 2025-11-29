import type { Config } from "tailwindcss"; // <-- Change "next" to "tailwindcss"

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // <--- YEH LINE MAGIC HAI (Sab kuch cover karegi)
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;