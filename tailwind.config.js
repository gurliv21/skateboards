/** @type {import('tailwindcss').Config} */
import fluid, { extract, screens, fontSize } from 'fluid-tailwind'

export default {
  content: {
    files:[    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"],
    extract

},
  theme: {
    screens,
    fontSize,
    extend: {
      colors: {
        "brand-blue": "#4876ff",
        "brand-lime": "#d9f154",
        "brand-navy": "#2e3192",
        "brand-orange": "#ff7347",
        "brand-pink": "#f7d0e9",
        "brand-purple": "#692e54",
        "brand-gray": "#fffdf9",
      },
      fontFamily: {
        sans: ["var(--font-bowlby-sc)"],
        mono: ["var(--font-dm-mono)"],
      },
    },
  },
  plugins: [
    fluid({
      checkSC144: false, 
    }),
  ],
  safelist: [
    "from-25%",
    "to-75%",
    "bg-[length:100%_400%]",
    "hover:bg-bottom",
    "~py-2.5/3",
    "~text-lg/2xl",
    "~gap-3/4",
    "~px-1/2",
    "~size-6/8",
  ],

}

