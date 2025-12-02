<template>
  <div class="min-h-screen pt-20">
    <div v-if="loading" class="flex items-center justify-center min-h-screen">
      <div class="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent"></div>
    </div>

    <div v-else-if="project" class="max-w-6xl mx-auto px-4 py-12">
      <!-- Back Button -->
      <router-link 
        to="/#projects"
        class="inline-flex items-center gap-2 mb-8 text-gray-400 hover:text-primary transition-colors"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Retour aux projets
      </router-link>

      <!-- Hero Image -->
      <div class="relative h-96 rounded-3xl overflow-hidden mb-12">
        <img :src="project.image" :alt="project.title" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-darker via-darker/50 to-transparent"></div>
      </div>

      <!-- Header -->
      <div class="mb-12">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 neon-text">{{ project.title }}</h1>
        <p class="text-xl text-gray-300 mb-6">{{ project.description }}</p>
        
        <div class="flex flex-wrap gap-4 mb-6">
          <div class="glass rounded-full px-4 py-2 flex items-center gap-2">
            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>{{ project.role }}</span>
          </div>
          <div class="glass rounded-full px-4 py-2 flex items-center gap-2">
            <svg class="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{{ project.date }}</span>
          </div>
          <div v-if="project.company" class="glass rounded-full px-4 py-2 flex items-center gap-2">
            <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span>{{ project.company }}</span>
          </div>
        </div>

        <!-- Technologies -->
        <div class="flex flex-wrap gap-2">
          <span 
            v-for="tech in project.technologies" 
            :key="tech"
            class="px-4 py-2 rounded-full glass-strong border border-primary/30 text-primary font-semibold"
          >
            {{ tech }}
          </span>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-8">
          <!-- Features -->
          <div class="glass-strong rounded-3xl p-8">
            <h2 class="text-2xl font-bold mb-6 flex items-center gap-3">
              <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Fonctionnalités principales
            </h2>
            <ul class="space-y-3">
              <li v-for="feature in project.features" :key="feature" class="flex items-start gap-3">
                <svg class="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span class="text-gray-300">{{ feature }}</span>
              </li>
            </ul>
          </div>

          <!-- Challenges -->
          <div v-if="project.challenges" class="glass-strong rounded-3xl p-8">
            <h2 class="text-2xl font-bold mb-6 flex items-center gap-3">
              <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Défis relevés
            </h2>
            <p class="text-gray-300 leading-relaxed">{{ project.challenges }}</p>
          </div>

          <!-- Outcome -->
          <div v-if="project.outcome" class="glass-strong rounded-3xl p-8">
            <h2 class="text-2xl font-bold mb-6 flex items-center gap-3">
              <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Résultats
            </h2>
            <p class="text-gray-300 leading-relaxed">{{ project.outcome }}</p>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Quick Info -->
          <div class="glass-strong rounded-3xl p-6 sticky top-24">
            <h3 class="text-xl font-bold mb-4">Informations</h3>
            <div class="space-y-4 text-sm">
              <div>
                <p class="text-gray-400 mb-1">Rôle</p>
                <p class="font-semibold">{{ project.role }}</p>
              </div>
              <div>
                <p class="text-gray-400 mb-1">Date</p>
                <p class="font-semibold">{{ project.date }}</p>
              </div>
              <div v-if="project.company">
                <p class="text-gray-400 mb-1">Organisation</p>
                <p class="font-semibold">{{ project.company }}</p>
              </div>
              <div>
                <p class="text-gray-400 mb-1">Technologies</p>
                <p class="font-semibold">{{ project.technologies.length }} technologies</p>
              </div>
            </div>

            <div class="mt-6 pt-6 border-t border-white/10">
              <router-link 
                to="/#contact"
                class="block w-full py-3 text-center rounded-xl gradient-primary font-semibold hover:scale-105 transition-transform"
              >
                Discutons de votre projet
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <h1 class="text-4xl font-bold mb-4">Projet non trouvé</h1>
        <router-link to="/#projects" class="text-primary hover:underline">
          Retour aux projets
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const project = ref(null)
const loading = ref(true)

onMounted(async () => {
  try {
    const response = await axios.get(`/api/projects/${route.params.slug}`)
    project.value = response.data.data
  } catch (error) {
    console.error('Erreur chargement projet:', error)
  } finally {
    loading.value = false
  }
})
</script>
