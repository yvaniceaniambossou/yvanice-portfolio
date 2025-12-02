<template>
  <div 
    class="group relative glass rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 cursor-pointer"
    @click="goToProject"
  >
    <!-- Image -->
    <div class="relative h-64 overflow-hidden">
      <img 
        :src="project.image" 
        :alt="project.title"
        class="w-full h-full object-cover transition-transform duration-500"
        :class="{ 'scale-110': isHovered }"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>
    </div>

    <!-- Content -->
    <div class="p-6">
      <h3 class="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
        {{ project.title }}
      </h3>
      <p class="text-gray-400 mb-4 line-clamp-2">
        {{ project.shortDescription }}
      </p>
      
      <!-- Technologies -->
      <div class="flex flex-wrap gap-2 mb-4">
        <span 
          v-for="tech in project.technologies.slice(0, 4)" 
          :key="tech"
          class="px-3 py-1 text-xs rounded-full bg-primary/20 text-primary border border-primary/30"
        >
          {{ tech }}
        </span>
      </div>

      <!-- CTA -->
      <div class="flex items-center text-primary font-semibold group-hover:gap-3 gap-2 transition-all">
        <span>Voir le projet</span>
        <svg class="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>

    <!-- Glow effect on hover -->
    <div 
      v-if="isHovered"
      class="absolute inset-0 pointer-events-none border-2 border-primary/50 rounded-2xl animate-glow-pulse"
    ></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  project: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const isHovered = ref(false)

const goToProject = () => {
  router.push(`/project/${props.project.slug}`)
}

// Event listeners for hover effects
const onMouseEnter = () => {
  isHovered.value = true
}

const onMouseLeave = () => {
  isHovered.value = false
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
