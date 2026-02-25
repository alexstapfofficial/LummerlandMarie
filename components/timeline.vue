<template>
    <section id="timeline">
        <h2 class="text-3xl font-bold text-center font-primary tracking-tight text-primary-900 bg-primary-50 py-12 sm:text-4xl">Tagesablauf</h2>
        <div class="flex justify-center bg-primary-50 font-primary p-8 sm:text-lg">
            <ul role="list" class="-mb-8 md:w-1/2">
                <li v-for="(event, eventIdx) in timeline" :key="event.id">
                <div class="relative pb-8">
                    <span v-if="eventIdx !== timeline.length - 1" class="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                    <div class="relative flex items-center justify-around space-x-8">
                    <div>
                        <span :class="[event.iconBackground, 'h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white']"></span>
                    </div>
                    <div class="flex items-center min-w-0 flex-1 justify-between space-x-8 pt-1.5">
                        <div>
                        <p class="sm:text-xl text-primary-700">
                            {{ event.content }} 
                        </p>
                        </div>
                        <div class="whitespace-nowrap text-right font-bold bg-white rounded-lg p-4 text-primary-500">
                        <time>{{ event.date }}</time>
                        </div>
                    </div>
                    </div>
                </div>
                </li>
            </ul>
        </div>
    </section>
  </template>
  
  <script setup>
  
  const timeline = [
    {
      id: 1,
      content: 'Bring- & Freispielzeit',
      date: '7:30 - 9:00 Uhr',
      iconBackground: 'bg-primary-600',
    },
    {
      id: 2,
      content: 'gemeinsames Frühstück',
      date: '9:00 Uhr',
      iconBackground: 'bg-primary-900',
    },
    {
      id: 3,
      content: 'Freispielzeit & Wickeln',
      date: '10:00 Uhr',
      iconBackground: 'bg-primary-200',
    },
    {
      id: 4,
      content: 'Morgenkreis',
      date: '11:15 Uhr',
      iconBackground: 'bg-primary-200',
    },
    {
      id: 5,
      content: 'gemeinsames Mittagessen',
      date: '12:00 Uhr',
      iconBackground: 'bg-primary-900',
    },
    {
      id: 6,
      content: 'Freispiel & Abholzeit',
      date: '12:30 - 13:00 Uhr',
      iconBackground: 'bg-primary-600',
    },
  ]
  </script>