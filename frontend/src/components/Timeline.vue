<template>
  <section id="timeline" class="section-padding bg-darker">
    <div class="max-w-5xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 neon-text">Mon Parcours</h2>
        <p class="text-gray-400 text-lg">De l'art oratoire à l'intelligence artificielle</p>
      </div>

      <div class="relative">
        <!-- Vertical Line -->
        <div class="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>

        <div class="space-y-12">
          <TimelineItem 
            v-for="(item, index) in timelineItems" 
            :key="index"
            :item="item"
            :index="index"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import TimelineItem from './TimelineItem.vue'

const timelineItems = [
  {
    year: '2025',
    title: 'Développeuse Data IA',
    organization: 'Coding Academy by Epitech',
    description: 'Formation intensive en Data Science, Machine Learning et Intelligence Artificielle',
    type: 'education'
  },
  {
    year: '2025',
    title: 'Certificat Postman',
    organization: 'Postman',
    description: 'Certification en testing d\'APIs et automatisation des tests',
    type: 'certification'
  },
  {
    year: '2024',
    title: 'Stage Développement Web',
    organization: 'Best Experts-Conseils',
    description: 'Développement de l\'application EducBest avec Laravel et Flutter',
    type: 'work'
  },
  {
    year: '2024',
    title: 'Conception Apps Web & Mobile',
    organization: 'Best Experts-Conseils',
    description: 'Formation en développement d\'applications web et mobiles',
    type: 'education'
  },
  {
    year: '2022-2025',
    title: 'Licence Génie Télécoms et TIC',
    organization: 'UCAO Cotonou',
    description: 'Formation universitaire en télécommunications et technologies de l\'information',
    type: 'education'
  },
  {
    year: '2022',
    title: 'Graphisme & Montage Vidéo',
    organization: 'Best Experts-Conseils',
    description: 'Formation en design graphique et montage vidéo (Photoshop, Premiere Pro)',
    type: 'training'
  },
  {
    year: '2020',
    title: 'Club RFI',
    organization: 'RFI',
    description: 'Participation au club d\'art oratoire et techniques d\'interview',
    type: 'activity'
  }
]
</script>
