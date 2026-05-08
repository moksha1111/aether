/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#07070B',
        ink: '#0E0E14',
        coal: '#15151D',
        ash: '#3A3A47',
        smoke: '#7B7B8B',
        mist: '#B8B8C4',
        pearl: '#EDEDF0',
        bone: '#F4F2F7',
        glow: '#C8FF3D',
        plasma: '#FF5C8A',
        ember: '#FF7A3C',
        cyan: '#5CE8FF',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.2em',
        widest3: '0.3em',
      },
    },
  },
  plugins: [],
}
