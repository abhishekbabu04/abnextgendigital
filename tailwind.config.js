export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#FFFFFF', panel: '#F3F7FD', line: '#D9E2F2', fog: '#0B1B3A', mute: '#52617E', lime: '#1A5FD0', mint: '#0891B2' },
      fontFamily: { display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'], sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'], mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'] },
    },
  },
  plugins: [],
};
