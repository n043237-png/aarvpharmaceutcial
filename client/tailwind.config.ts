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
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          50: "#F1F8F4",
          100: "#DEF0E5",
          200: "#BEE0CD",
          300: "#8FC7A8",
          400: "#5CA880",
          500: "#368A60",
          600: "#276E4B",
          700: "#1E583C",
          800: "#1B4732",
          900: "#133827",
          950: "#091F15",
        },
        gold: {
          50: "#FDF9EE",
          100: "#FAF1D3",
          200: "#F5E0A4",
          300: "#EFCB6E",
          400: "#E7B23E",
          500: "#D49B24",
          600: "#B87A1B",
          700: "#925918",
          800: "#78471A",
          900: "#643B1B",
        },
        herbal: {
          cream: "#FAF7F2",
          surface: "#F4EFEA",
          border: "#E7DFD5",
          muted: "#7E8C83",
          charcoal: "#1C2520",
        },
        dosha: {
          vata: "#7986CB",
          pitta: "#E57373",
          kapha: "#81C784",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(19, 56, 39, 0.04)",
        card: "0 8px 30px rgba(19, 56, 39, 0.08)",
        floating: "0 14px 40px rgba(19, 56, 39, 0.12)",
        glow: "0 0 25px rgba(212, 155, 36, 0.25)",
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        }
      },
      animation: {
        'pulse-slow': 'pulseSlow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};

export default config;
