<template>
  <div 
    class="relative flex items-center"
    :class="index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
  >
    <!-- Content -->
    <div 
      class="w-full md:w-5/12 ml-16 md:ml-0"
      :class="index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'"
    >
      <div class="glass-strong rounded-2xl p-6 hover:scale-105 transition-all group cursor-pointer">
        <div class="flex items-center gap-3 mb-3">
          <span class="px-3 py-1 rounded-full text-sm font-semibold"
                :class="typeColors[item.type]">
            {{ item.year }}
          </span>
          <span class="text-xs px-2 py-1 rounded-full bg-white/5">
            {{ typeLabels[item.type] }}
          </span>
        </div>
        <h3 class="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {{ item.title }}
        </h3>
        <p class="text-primary font-semibold mb-2 text-sm">
          {{ item.organization }}
        </p>
        <p class="text-gray-400 text-sm">
          {{ item.description }}
        </p>
      </div>
    </div>

    <!-- Center Dot -->
    <div class="absolute left-8 md:left-1/2 w-4 h-4 rounded-full border-4 border-primary bg-dark -translate-x-1/2 group-hover:scale-150 transition-transform z-10"></div>
  </div>
</template>

<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    required: true
  }
})

const typeColors = {
  education: 'bg-primary/20 text-primary',
  work: 'bg-secondary/20 text-secondary',
  certification: 'bg-accent/20 text-accent',
  training: 'bg-primary/20 text-primary',
  activity: 'bg-secondary/20 text-secondary'
}

const typeLabels = {
  education: 'Formation',
  work: 'Expérience',
  certification: 'Certification',
  training: 'Formation',
  activity: 'Activité'
}
</script>
