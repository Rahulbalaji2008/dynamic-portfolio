export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}', './components/**/*.{js,jsx}', './pages/**/*.{js,jsx}', './context/**/*.{js,jsx}', './hooks/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        glow: '0 24px 80px rgba(20,184,166,.22)'
      }
    }
  },
  plugins: []
};
