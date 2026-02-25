<template>
  <section id="about">   
    <div class="bg-primary-50 text-primary-600 font-primary py-24 md:py-32">
      <div class="mx-auto grid max-w-7xl grid-cols-1 gap-x-8 gap-y-20 px-6 lg:px-8 xl:grid-cols-5">
        <div class="max-w-2xl xl:col-span-2">
          <h2 class="text-3xl font-bold font-primary tracking-tight text-primary-900 sm:text-4xl">Team</h2>
          <p class="mt-6 text-lg leading-8 text-primary-600">  </p>
        </div>
        <ul role="list" class="-mt-12 space-y-12 divide-y divide-primary-900 xl:col-span-3">
          <li v-for="person in people" :key="person.name" class="flex flex-col gap-10 pt-12 sm:flex-row">
            <nuxt-img class="aspect-[4/5] w-52 flex-none rounded-2xl object-cover" :src="person.imageUrl" alt="" />
            <div class="max-w-xl flex-auto">
              <h3 class="text-xl font-semibold font-primary leading-8 tracking-tight text-primary-900">{{ person.name }}</h3>
              <p class="text-base leading-7 text-primary-600">{{ person.role }}</p>
              <p class="mt-6 text-base leading-7 text-primary-600">{{ person.bio }}</p>
              <p class="text-base leading-7 text-primary-600">{{ person.since}}</p>

            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
  </template>
  
  <script setup>
  


  const people = [
    {
      name: 'Marie Kullmann (geb. 2001)',
      role: 'Leitung & Träger',
      imageUrl: 'Marie.webp',
      bio: 'Qualifizierte Erzieherin und Tagesmutter',
      since: 'Seit 2022 im Lummerland'
    },
    {
      name: 'Susanne Hagemann (geb. 1976)',
      role: 'Qualifizierte Erzieherin und Tagesmutter',
      imageUrl: 'Susanne.webp',
      bio: 'Zwei eigene Kinder',
      since: 'Seit 2017 im Lummerland'
    },
    {
      name: 'Döndü Aydin (geb. 1976)',
      role: 'Qualifizierte Tagesmutter',
      imageUrl: 'doendue.webp',
      bio: 'Ersatzkraft bei Verhinderung oder im Krankheitsfall und 1 Mal wöchentlich zur Kontaktpflege mit den Kindern',
      since: 'Seit 2019 im Lummerland'
    }

  ]
  </script>