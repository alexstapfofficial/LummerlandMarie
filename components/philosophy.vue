<template>
   <section id="philosophy">
    <div class="relative bg-primary-50 font-primary">
      <div class="mx-auto max-w-7xl flex justify-center items-center lg:px-8">
        <div class="px-6 lg:contents">
          <div class="mx-auto max-w-2xl pb-24 pt-16 sm:pb-32 sm:pt-20 lg:ml-8 lg:mr-0 lg:w-full lg:max-w-lg lg:flex-none lg:pt-32 xl:w-1/2">
            <h1 class="mt-2 text-3xl font-bold  tracking-tight text-primary-900 sm:text-4xl">Vorwort</h1>            
            <div class="mt-10 max-w-xl text-lg leading-7 text-primary-700 lg:max-w-none">
              <p>Die Großtagespflege "Lummerland" wurde 2007 von der damaligen Leitung Eva Kempf gegründet und 2022 von der jetzigen Leitung Marie Kullmann übernommen. Seit Anfang Mai 2023 sind wir in eine größere Wohnung gezogen, die komplett neu eingerichtet und umstrukturiert wurde. Hier betreuen wir 10 Kinder im Alter von 1 - 3 Jahren. 
Wir bieten eine familiennahe und persönliche Betreuung in einer harmonischen Atmosphäre an und können durch die bewusst niedrig gehaltene Gruppengröße auf jedes Kind und dessen Bedürfnisse individuell eingehen und es fördern und fordern. </p>
              <p class="mt-8"></p>
              <nuxt-img src="9.webp" alt="" class="rounded-xl mt-12"/>

              <h2 class="mt-16 text-2xl font-bold font-primary first-letter:tracking-tight text-primary-900 mb-8">Staatlich geprüft und gefördert</h2>
              <p>Unsere Großtagespflege "Lummerland" wird privat getragen und ist in Zusammenarbeit mit dem Amt für Kinder, Jugend und Familie, sowie dem Landratsamt.
Die Grundlage unserer Arbeit basiert auf den gesetzlichen Vorgaben des Bayrischen Kinderbildungs- und Betreuungsgesetzes (BayKiBiG) mit der Ausführungsverordnung (AV), das Sozialgesetzbuch SGB VIII,  SGB X und SGB IX, das Infektionsschutzgesetz (ifSG), als auch die Umsetzung des Bayrischen Bildungs- und Erziehungsplans (BayBEP).
</p>
              <h2 class="mt-16 text-2xl font-bold font-primary first-letter:tracking-tight text-primary-900">Das bieten wir Ihren Kindern:</h2>

              <ul role="list" class="mt-8">
                <li v-for="(event, eventIdx) in timeline" :key="event.id">
                <div class="relative pb-8">
                    <span v-if="eventIdx !== timeline.length - 1" class="absolute left-3 top-3 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                    <div class="relative flex items-center justify-around space-x-8">
                    <div>
                        <span :class="[event.iconBackground, 'h-6 w-6 rounded-full flex items-center justify-center ring-8 ring-white']"></span>
                    </div>
                    <div class="flex items-center min-w-0 flex-1 justify-between space-x-8 pt-1.5">
                        <div>
                        <p class="sm:text-xl text-primary-700">
                            {{ event.content }} 
                        </p>
                        </div>
                    </div>
                    </div>
                </div>
                </li>
              </ul>
            </div>
          </div>
        </div>  
      </div>
    </div>
  </section>
  </template>

<script setup>
  const timeline = [
    {
      id: 1,
      content: 'Förderung der Selbstständigkeit und des Selbstvertrauens',
      iconBackground: 'bg-primary-600',
    },
    {
      id: 2,
      content: 'Unterstützung der Fähigkeiten und Interessen der Kinder',
      iconBackground: 'bg-primary-600',
    },
    {
      id: 3,
      content: 'Sozialer Kontakt mit anderen Kindern',
      iconBackground: 'bg-primary-200',
    },
    {
      id: 4,
      content: 'Individuelle Förderung',
      iconBackground: 'bg-primary-200',
    },
    {
      id: 5,
      content: 'Kindgerechte und sichere Umgebung',
      iconBackground: 'bg-primary-900',
    },
    {
      id: 6,
      content: 'Liebevolles und soziales Miteinander',
      iconBackground: 'bg-primary-900',
    },
    {
      id: 7,
      content: 'Rituale, Regeln und Grenzen, an welchen sich die Kinder orientieren können und die ihnen Sicherheit und Struktur geben',
      iconBackground: 'bg-primary-300',
    },
    {
      id: 8,
      content: 'Großzügiges Raumangebot und einen Garten mit unseren "Lummerland" Hühnern und Hasen',
      iconBackground: 'bg-primary-300',
    },
    {
      id: 9,
      content: 'Vielfältige Bildungs- und Entwicklungsangebote, sowie unterschiedliche Sinneserfahrungen, die die Kinder dabei machen',
      iconBackground: 'bg-primary-400',
    },
    {
      id: 10,
      content: 'Enge Zusammenarbeit und Austausch mit den Eltern',
      iconBackground: 'bg-primary-400',
    },
  ]
  </script>

  
 