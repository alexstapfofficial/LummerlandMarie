<template>
    <Disclosure as="nav" class="bg-white text-primary-700 w-full z-10 font-primary" v-slot="{ open }">
      <div class="mx-auto w-full px-4">
        <div class="flex h-16 items-center justify-between">
          <div class="flex flex-shrink-0 items-center">
            <h1 class="font-primary font-bold text-2xl sm:text-4xl">Großtagespflege Lummerland</h1>
          </div>        
          <div class="-mr-2 flex">
            <!-- Mobile menu button -->
            <DisclosureButton class="inline-flex items-center justify-center rounded-md p-2 text-primary-500 hover:bg-primary-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
              <span class="sr-only">Open main menu</span>
              <Bars3Icon v-if="!open" class="block h-8 w-8" aria-hidden="true" />
              <XMarkIcon v-else class="block h-6 w-6" aria-hidden="true" />
            </DisclosureButton>
          </div>
        </div>
      </div>
  
      <DisclosurePanel>
        <div class="space-y-1 px-2 pb-3 pt-2">
          <!-- Current: "bg-gray-900 text-white", Default: "text-white hover:bg-gray-700 hover:text-white" -->
          <NuxtLink :to ="{path: '/', hash: '#philosophy'}"><DisclosureButton as="a" href="#" class="block rounded-md px-3 py-2 text-lg font-medium hover:bg-primary-50 hover:text-primary-500">Über Uns</DisclosureButton></NuxtLink>
          <NuxtLink :to ="{path: '/', hash: '#about'}"><DisclosureButton as="a" href="#" class="block rounded-md px-3 py-2 text-lg font-medium hover:bg-primary-50 hover:text-primary-500">Team</DisclosureButton></NuxtLink>
          <NuxtLink :to ="{path: '/', hash: '#timeline'}"><DisclosureButton as="a" href="#" class="block rounded-md px-3 py-2 text-lg font-medium hover:bg-primary-50 hover:text-primary-500">Tagesablauf</DisclosureButton></NuxtLink>
          <NuxtLink :to ="{path: '/', hash: '#holiday'}"><DisclosureButton as="a" href="#" class="block rounded-md px-3 py-2 text-lg font-medium hover:bg-primary-50 hover:text-primary-500">Ferientage</DisclosureButton></NuxtLink>
          <NuxtLink :to ="{path: '/', hash: '#pricing'}"><DisclosureButton as="a" href="#" class="block rounded-md px-3 py-2 text-lg font-medium hover:bg-primary-50 hover:text-primary-500">Beiträge</DisclosureButton></NuxtLink>
          <NuxtLink :to ="{path: '/', hash: '#contact'}"><DisclosureButton as="a" href="#" class="block rounded-md px-3 py-2 text-lg font-medium hover:bg-primary-50 hover:text-primary-500">Kontakt & Anmeldeformular</DisclosureButton></NuxtLink>
        </div>
      </DisclosurePanel>
    </Disclosure>
  </template>
  
  <script setup>
  import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/vue'
  import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
  </script>