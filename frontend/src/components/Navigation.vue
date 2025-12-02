<template>
  <nav class="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <router-link to="/" class="text-xl font-bold neon-text">
          MC.A
        </router-link>
        
        <div class="hidden md:flex items-center gap-8">
          <a href="#about" class="hover:text-primary transition-colors">À propos</a>
          <a href="#projects" class="hover:text-primary transition-colors">Projets</a>
          <a href="#skills" class="hover:text-primary transition-colors">Compétences</a>
          <a href="#timeline" class="hover:text-primary transition-colors">Parcours</a>
          <a href="#contact" class="hover:text-primary transition-colors">Contact</a>
        </div>

        <button 
          @click="toggleMenu" 
          class="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          <svg v-if="!isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide">
      <div v-if="isMenuOpen" class="md:hidden glass-strong border-t border-white/10">
        <div class="px-4 py-4 space-y-3">
          <a href="#about" @click="closeMenu" class="block py-2 hover:text-primary transition-colors">À propos</a>
          <a href="#projects" @click="closeMenu" class="block py-2 hover:text-primary transition-colors">Projets</a>
          <a href="#skills" @click="closeMenu" class="block py-2 hover:text-primary transition-colors">Compétences</a>
          <a href="#timeline" @click="closeMenu" class="block py-2 hover:text-primary transition-colors">Parcours</a>
          <a href="#contact" @click="closeMenu" class="block py-2 hover:text-primary transition-colors">Contact</a>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
</style>
