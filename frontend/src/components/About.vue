<template>
  <section id="about" class="section-padding bg-darker">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 neon-text">À Propos</h2>
        <p class="text-gray-400 text-lg">Passionnée par la technologie et l'innovation</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div class="glass-strong rounded-3xl p-8">
          <h3 class="text-2xl font-bold mb-4 text-primary">Mon Parcours</h3>
          <p class="text-gray-300 leading-relaxed mb-6">
            Étudiante motivée en Data & Intelligence Artificielle à la Coding Academy by Epitech, 
            je suis passionnée par la technologie, le développement informatique et l'innovation. 
          </p>
          <p class="text-gray-300 leading-relaxed mb-6">
            Dotée d'une expérience pratique grâce à des stages chez Best Experts Conseils et divers projets académiques, 
            je développe mes compétences en data science, développement web/mobile et cybersécurité.
          </p>
          <p class="text-gray-300 leading-relaxed">
            Mon objectif est d'intégrer des environnements stimulants pour renforcer mes compétences et contribuer 
            au développement technologique du Bénin.
          </p>
        </div>

        <div class="space-y-6">
          <!-- Card 1: Formation -->
          <div class="glass rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer group">
            <div class="flex items-start gap-4">
              <div class="p-3 rounded-xl bg-primary/20 group-hover:bg-primary transition-colors">
                <svg class="w-6 h-6 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <h4 class="font-bold text-lg mb-2">Formation Académique</h4>
                <ul class="text-gray-400 space-y-1 text-sm">
                  <li>• Coding Academy by Epitech - Data IA (2025)</li>
                  <li>• Licence Génie Télécoms - UCAO (2022-2025)</li>
                  <li>• Certifiée Postman API Testing (2025)</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 2: Expérience -->
          <div class="glass rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer group">
            <div class="flex items-start gap-4">
              <div class="p-3 rounded-xl bg-secondary/20 group-hover:bg-secondary transition-colors">
                <svg class="w-6 h-6 text-secondary group-hover:text-dark transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h4 class="font-bold text-lg mb-2">Expériences</h4>
                <ul class="text-gray-400 space-y-1 text-sm">
                  <li>• Stage Dev Web - Best Experts Conseils (2024)</li>
                  <li>• Projet EducBest - App Gestion Scolaire</li>
                  <li>• YOWL - Réseau social d'avis (Vue.js)</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Card 3: Compétences -->
          <div class="glass rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer group">
            <div class="flex items-start gap-4">
              <div class="p-3 rounded-xl bg-accent/20 group-hover:bg-accent transition-colors">
                <svg class="w-6 h-6 text-accent group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h4 class="font-bold text-lg mb-2">Domaines d'Expertise</h4>
                <ul class="text-gray-400 space-y-1 text-sm">
                  <li>• Data Science & Machine Learning</li>
                  <li>• Développement Web (Laravel, Vue.js)</li>
                  <li>• Développement Mobile (Flutter)</li>
                  <li>• Cybersécurité & OWASP</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
