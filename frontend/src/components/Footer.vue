<template>
  <footer class="bg-darker border-t border-white/10 py-12">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <!-- About -->
        <div>
          <h3 class="text-xl font-bold mb-4 neon-text">Marie-Conceptia ANIAMBOSSOU</h3>
          <p class="text-gray-400 mb-4">
            Développeuse Data IA passionnée par l'innovation technologique et le développement durable.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-xl font-bold mb-4">Liens rapides</h3>
          <ul class="space-y-2">
            <li><a href="#about" class="text-gray-400 hover:text-primary transition-colors">À propos</a></li>
            <li><a href="#projects" class="text-gray-400 hover:text-primary transition-colors">Projets</a></li>
            <li><a href="#skills" class="text-gray-400 hover:text-primary transition-colors">Compétences</a></li>
            <li><a href="#contact" class="text-gray-400 hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-xl font-bold mb-4">Contact</h3>
          <ul class="space-y-2 text-gray-400">
            <li>+229 01 41 61 28 28</li>
            <li>marie-conceptia.aniambossou@epitech.eu</li>
            <li class="flex gap-4 mt-4">
              <a href="https://github.com/yvaniceaniambossou" target="_blank" class="hover:text-primary transition-colors">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/yvaniceaniambossou/" target="_blank" class="hover:text-primary transition-colors">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10 pt-8 text-center text-gray-400">
        <p>&copy; {{ new Date().getFullYear() }} Marie-Conceptia ANIAMBOSSOU. Tous droits réservés.</p>
      </div>
    </div>
  </footer>
</template>
