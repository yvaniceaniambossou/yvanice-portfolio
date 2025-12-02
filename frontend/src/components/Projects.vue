<template>
  <section id="projects" class="section-padding bg-dark">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 neon-text">Mes Projets</h2>
        <p class="text-gray-400 text-lg">Découvrez mes réalisations en Data, IA et développement</p>
      </div>

      <div v-if="loading" class="text-center py-20">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProjectCard 
          v-for="project in projects" 
          :key="project.id" 
          :project="project"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import ProjectCard from './ProjectCard.vue'

const projects = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const response = await axios.get('/api/projects')
    projects.value = response.data.data
  } catch (error) {
    console.error('Erreur chargement projets:', error)
  } finally {
    loading.value = false
  }
})
</script>
