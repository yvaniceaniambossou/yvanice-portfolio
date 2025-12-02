<template>
  <section id="skills" class="section-padding bg-dark">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 neon-text">Compétences</h2>
        <p class="text-gray-400 text-lg">Technologies et outils que je maîtrise</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Développement Web -->
        <div class="glass-strong rounded-3xl p-8 hover:scale-105 transition-all group">
          <div class="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
            <svg class="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <h3 class="text-xl font-bold mb-4">Développement Web</h3>
          <div class="flex flex-wrap gap-2">
            <span v-for="skill in webSkills" :key="skill" class="px-3 py-1 text-sm rounded-full glass">
              {{ skill }}
            </span>
          </div>
        </div>

        <!-- Data & IA -->
        <div class="glass-strong rounded-3xl p-8 hover:scale-105 transition-all group">
          <div class="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
            <svg class="w-8 h-8 text-secondary group-hover:text-dark transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 class="text-xl font-bold mb-4">Data & IA</h3>
          <div class="flex flex-wrap gap-2">
            <span v-for="skill in dataSkills" :key="skill" class="px-3 py-1 text-sm rounded-full glass">
              {{ skill }}
            </span>
          </div>
        </div>

        <!-- Mobile -->
        <div class="glass-strong rounded-3xl p-8 hover:scale-105 transition-all group">
          <div class="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-6 group-hover:bg-accent transition-colors">
            <svg class="w-8 h-8 text-accent group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 class="text-xl font-bold mb-4">Développement Mobile</h3>
          <div class="flex flex-wrap gap-2">
            <span v-for="skill in mobileSkills" :key="skill" class="px-3 py-1 text-sm rounded-full glass">
              {{ skill }}
            </span>
          </div>
        </div>

        <!-- Outils -->
        <div class="glass-strong rounded-3xl p-8 hover:scale-105 transition-all group">
          <div class="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
            <svg class="w-8 h-8 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 class="text-xl font-bold mb-4">Outils & Design</h3>
          <div class="flex flex-wrap gap-2">
            <span v-for="skill in toolsSkills" :key="skill" class="px-3 py-1 text-sm rounded-full glass">
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const webSkills = ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'Vue.js', 'MySQL']
const dataSkills = ['Python', 'Pandas', 'NumPy', 'TensorFlow', 'Keras', 'Machine Learning', 'Deep Learning']
const mobileSkills = ['Flutter', 'Dart', 'React Native', 'API REST']
const toolsSkills = ['Git/GitHub', 'Figma', 'Photoshop', 'Premiere Pro', 'VS Code', 'Postman']
</script>
