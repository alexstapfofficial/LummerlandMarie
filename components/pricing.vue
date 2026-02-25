<template>
  <section id="pricing">
    <div class="bg-primary-50 py-24 sm:py-32 font-primary">
      <div class="mx-auto max-w-7xl">
        <div class="mx-auto max-w-4xl text-center">
          <p class="mt-2 text-3xl font-bold tracking-tight text-primary-900 sm:text-5xl">Elternbeiträge</p>
        </div>        
        <div class="mt-8 flow-root">
          <div class="flex justify-center overflow-x-auto">
            <div class="inline-block mt-12 w-full align-middle sm:px-6 lg:px-48">
              <table class="min-w-full divide-y border-primary-900 border-1 divide-primary-900 bg-white text-center sm:rounded-2xl">
                <thead>
                  <tr class="divide-x divide-primary-900 ">
                    <th scope="col" class="py-2 px-2 text-sm font-semibold text-primary-900 sm:pl-0">tägliche Betreuungszeit:</th>
                    <th scope="col" class="px-2 py-2 text-sm font-semibold text-primary-900">wöchentlichen Betreuungszeit:</th>
                    <th scope="col" class="px-2 py-2 text-sm font-semibold text-primary-900">Elterbeitrag:</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-primary-900  ">
                  <tr v-for="price in Pricing" class="divide-x divide-primary-900 ">
                    <td class="whitespace-nowrap py-2 pl-2 pr-2 text-sm font-medium text-primary-600 sm:pl-0">{{ price.daily }}</td>
                    <td class="whitespace-nowrap p-2 text-sm text-primary-600">{{ price.weekly }}</td>
                    <td class="whitespace-nowrap p-2 text-sm text-primary-600 font-bold">{{ price.price }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  </template>

<script setup>
const Pricing = [
  { daily: '1 bis 2 Stunden', weekly: 'max. 10 Stunden', price: '85,00€'},
  { daily: 'mehr als 2 bis 3 Stunden', weekly: '10,1 - 15 Stunden', price: '105,00€'},
  { daily: 'mehr als 3 bis 4 Stunden', weekly: '15,1 - 20 Stunden', price: '120,00€'},
  { daily: 'mehr als 4 bis 5 Stunden', weekly: '20,1 - 25 Stunden', price: '135,00€'},
  { daily: 'mehr als 5 bis 6 Stunden', weekly: '25,1 - 30 Stunden', price: '155,00€'},
]
</script>

