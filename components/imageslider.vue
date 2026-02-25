
<template>
    <div class="bg-primary-50">
        <h1 class="text-2xl font-bold font-primary tracking-tight text-center text-primary-900 sm:text-4xl px-6 mb-6">Eindrücke aus unserem Lummerland</h1>
        <Carousel id="gallery" :items-to-show="1.5" :wrap-around="true" v-model="currentSlide" class="lg:hidden">
            <Slide v-for="(image, index) in images" :key="image.id">
                <button @click="console.log(image.url)"><nuxt-img :src="image.url" class="aspect-[4/5] lg:aspect-[5/4] w-1/1 flex-none rounded-2xl object-cover"/></button>
            </Slide>
        </Carousel>
        <Carousel id="gallery" :items-to-show="3.5" :wrap-around="true" v-model="currentSlide" class="hidden lg:block">
            <Slide v-for="(image, index) in images" :key="image.id">
                <button @click="console.log(image.url)"><nuxt-img :src="image.url" class="aspect-[4/5] w-1/1 flex-none rounded-2xl object-cover"/></button>
            </Slide>
        </Carousel>
    </div>
  </template>
  
  <script>
  import { defineComponent } from 'vue'
  import { Carousel, Slide } from 'vue3-carousel'
  
  import 'vue3-carousel/dist/carousel.css'
  
  export default defineComponent({
    name: 'Gallery',
    components: {
      Carousel,
      Slide,
    },
    data: () => ({
      currentSlide: 0,
      images: [{id: 1,url:'1.webp'}, {id: 2,url:'2.webp'}, {id: 3,url:'3.webp'},
               {id: 4,url:'4.webp'}, {id: 5,url:'5.webp'}, {id: 6,url:'6.webp'},
               {id: 7,url:'7.webp'}, {id: 8,url:'8.webp'},]
    }),
    methods: {
      slideTo(val) {
        this.currentSlide = val
      },
    },
  })
  </script>

<style>
.carousel__item {
  min-height: 200px;
  width: 100%;
  background-color: var(--vc-clr-primary);
  color: var(--vc-clr-white);
  font-size: 20px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.carousel__slide {
  padding: 10px;
}

.carousel__prev,
.carousel__next {
  box-sizing: content-box;
  border: 5px solid white;
}
</style>