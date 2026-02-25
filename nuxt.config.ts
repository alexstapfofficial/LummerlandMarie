// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  css: [
    '@/assets/css/main.css',
  ],
  modules:[
    '@nuxt/image',
  ],

  image: {
    quality: 80,
    densities: [1, 2, 3],
    dir: 'assets/img',
    format: ['webp'],
    // The screen sizes predefined by `@nuxt/image`:
    screens: {
      'xs': 320,
      'sm': 640,
      'md': 768,
      'lg': 1024,
      'xl': 1280,
      'xxl': 1536,
      '2xl': 1536
    },
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  app:{
    head: {
      title: 'Großtagespflege - Lummerland Großheubach Familiennahe Kleinkinderbetreuung',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
   
        
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' }
      ],
    }
  }
})

