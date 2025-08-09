module.exports = {
  darkMode: 'class', // Enables class-based dark mode
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
      brand: {
        primary: '#2A4365', // deep blue
        secondary: '#F6AD55', // warm orange
        accent: '#38B2AC', // teal
        light: '#EDF2F7',
        dark: '#1A202C',
      },
        accent: {
          light: "#FFD8A8",   // Soft Orange
          DEFAULT: "#FF8B00", // Bright Orange
          dark: "#C75B00"     // Burnt Orange
        },
        neutral: {
          light: "#F4F6F8",   // Off White
          DEFAULT: "#DFE3E8", // Light Gray
          dark: "#6B7280",    // Medium Gray
        },
        // Dark mode variants
        darkbg: {
          light: "#1E293B",   // Dark Slate
          DEFAULT: "#0F172A", // Almost Black
          dark: "#020617"     // True Black
        },
        darktext: {
          light: "#CBD5E1",   // Light Gray Text
          DEFAULT: "#E2E8F0", // Almost White
          dark: "#F8FAFC"     // Pure White
        }
      }
    },
  },
  plugins: [],
}
