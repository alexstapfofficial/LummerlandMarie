<template>
    <section id="holiday">
    <div class="px-4 sm:px-6 lg:px-8 bg-primary-50 font-primary py-24">
      <div class="sm:flex sm:items-center">
        <div class="sm:flex-auto">
          <h1 class="mt-2 text-center text-3xl font-bold tracking-tight text-primary-900 sm:text-5xl">Ferientage</h1>
          <p class="mx-auto mt-6 max-w-2xl text-center text-xl leading-8 text-primary-600">Das Lummerland ist während den folgenden Zeiten und allen gesetzlichen Feiertagen geschlossen.</p>
        </div>
      </div>
      <div class="mt-8 flow-root">
        <div class="flex justify-center overflow-x-auto">
          <div class="inline-block mt-12 w-full align-middle sm:px-6 lg:px-48">
            <table class="min-w-full divide-y border-primary-900 border-1 divide-primary-900 bg-white text-center rounded-2xl">
              <thead>
                <tr class="divide-x divide-primary-900 ">
                  <th scope="col" class="py-3.5 pl-4 pr-4 text-sm font-semibold text-primary-900 sm:pl-0">Ferien</th>
                  <th scope="col" class="px-4 py-3.5 text-sm font-semibold text-primary-900">Beginn</th>
                  <th scope="col" class="px-4 py-3.5 text-sm font-semibold text-primary-900">Ende</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-primary-900  ">
                <tr v-for="holiday in Holidays" class="divide-x divide-primary-900 tracking-widest">
                  <td class="whitespace-nowrap py-4 pl-4 pr-4 text-sm font-medium text-primary-600 sm:pl-0">{{ holiday.name }}</td>
                  <td class="whitespace-nowrap p-4 text-sm text-primary-600">{{ holiday.begin }}</td>
                  <td class="whitespace-nowrap p-4 text-sm text-primary-600">{{ holiday.end }}</td>
                </tr>
              </tbody>
            </table>
          <!--  <div class="px-4 sm:px-6 lg:px-8 mt-8">
              <p class="font-primary text-xl"><span class="text-primary-900">Brückentag: </span> 30.05.2025 </p>
            </div> -->
          </div>
        </div>
      </div>
    </div>
  </section>
  </template>
  
  <script setup>
  const Holidays = [
    { name: 'Ostern', begin: '30.03.2026', end: '06.04.2026'},
    { name: 'Pfingsten', begin: '01.06.2026', end: '07.06.2026'},
    { name: 'Sommer', begin: '11.08.2026', end: '30.08.2026'},
    { name: 'Weihnachten', begin: '24.12.2026', end: '10.01.2027'}

  ]
  </script>