/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue"
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#ffffff',
          container: '#f5f5f5',
          'container-low': '#fafafa',
          variant: '#e0e0e0',
          dim: '#cccccc'
        },
        primary: '#1a1a1a',
        'on-primary': '#ffffff',
        secondary: '#666666',
        outline: '#e0e0e0',
        'outline-variant': '#f0f0f0'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif']
      }
    },
  },
  plugins: [],
}
