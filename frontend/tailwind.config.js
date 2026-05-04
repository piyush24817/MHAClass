export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050816',
        panel: '#0f172a',
        neon: '#38bdf8',
        accent: '#0ea5e9',
      },
      boxShadow: {
        glow: '0 0 30px rgba(56, 189, 248, 0.15)',
      },
    },
  },
  plugins: [],
};
