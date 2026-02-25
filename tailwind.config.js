/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}",
    "./app.vue"
  ],  
  theme: {
    extend: {
      colors:{
        primary: {
          '50': '#F2EFDF',
          '100': '#F2EFDF',
          '200': '#F2DEA2',
          '300': '#F2DEA2',
          '400': '#F2AC57',
          '500': '#F2AC57',
          '600': '#735032',
          '700': '#735032',
          '800': '#D9895B',
          '900': '#D9895B'
        },
      },
      fontFamily: {
        'primary': ['Neucha', 'serif'],
        'content': ['SourceSans', 'sans']
      },
      backgroundImage: {
        'hero': "url('./assets/img/hero.webp')",
        'baby': "url('./assets/img/baby.png')",
        'team': "url('./assets/img/team.png')",
      }
    },
  },
  plugins: [],
}
