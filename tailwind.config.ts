import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#FFFFFF',
        red: '#DC143C',
        gray: '#666666',
      },
      fontFamily: {
        heading: ['Anton', 'sans-serif'],
        body: ['Space Grotesk', 'sans-serif'],
      },
      maxWidth: {
        'content': '1200px',
        'narrow': '900px',
        'tight': '800px',
      },
    },
  },
  plugins: [],
};
export default config;
