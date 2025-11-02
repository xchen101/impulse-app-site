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
        black: '#2C2828',
        white: '#D9D8D8',
        red: '#801D17',
        gray: '#666666',
        'light-gray': '#E0E0E0',
        'bg-gray': '#F8F8F8',
      },
      fontFamily: {
        heading: ['Knewave', 'cursive'],
        body: ['Roboto', 'sans-serif'],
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
