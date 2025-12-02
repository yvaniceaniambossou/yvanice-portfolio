<template>
  <section id="contact" class="section-padding bg-dark">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold mb-4 neon-text">Contactez-moi</h2>
        <p class="text-gray-400 text-lg">Discutons de vos projets et collaborations</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Contact Info -->
        <div class="space-y-6">
          <div class="glass-strong rounded-2xl p-6">
            <h3 class="text-2xl font-bold mb-6">Informations de contact</h3>
            
            <div class="space-y-4">
              <div class="flex items-start gap-4">
                <div class="p-3 rounded-xl bg-primary/20">
                  <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p class="font-semibold mb-1">Téléphone</p>
                  <a href="tel:+22901416128" class="text-gray-400 hover:text-primary transition-colors">
                    +229 01 41 61 28 28
                  </a>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="p-3 rounded-xl bg-secondary/20">
                  <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p class="font-semibold mb-1">Email</p>
                  <a href="mailto:marie-conceptia.aniambossou@epitech.eu" class="text-gray-400 hover:text-primary transition-colors break-all">
                    marie-conceptia.aniambossou@epitech.eu
                  </a>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="p-3 rounded-xl bg-accent/20">
                  <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p class="font-semibold mb-1">Localisation</p>
                  <p class="text-gray-400">Cotonou, Bénin</p>
                </div>
              </div>
            </div>

            <div class="mt-8 pt-6 border-t border-white/10">
              <p class="font-semibold mb-4">Réseaux sociaux</p>
              <div class="flex gap-4">
                <a href="https://github.com/yvaniceaniambossou" target="_blank" 
                   class="p-3 glass rounded-xl hover:bg-primary hover:scale-110 transition-all">
                  <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/yvaniceaniambossou/" target="_blank"
                   class="p-3 glass rounded-xl hover:bg-primary hover:scale-110 transition-all">
                  <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="glass-strong rounded-2xl p-6">
          <h3 class="text-2xl font-bold mb-6">Envoyez-moi un message</h3>
          
          <form @submit.prevent="submitForm" class="space-y-4">
            <div>
              <label class="block text-sm font-semibold mb-2">Nom</label>
              <input 
                v-model="form.name"
                type="text" 
                required
                class="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-primary focus:outline-none transition-colors"
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold mb-2">Email</label>
              <input 
                v-model="form.email"
                type="email" 
                required
                class="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-primary focus:outline-none transition-colors"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold mb-2">Sujet</label>
              <input 
                v-model="form.subject"
                type="text" 
                required
                class="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-primary focus:outline-none transition-colors"
                placeholder="Sujet du message"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold mb-2">Message</label>
              <textarea 
                v-model="form.message"
                required
                rows="5"
                class="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-primary focus:outline-none transition-colors resize-none"
                placeholder="Votre message..."
              ></textarea>
            </div>

            <button 
              type="submit"
              :disabled="loading"
              class="w-full py-4 rounded-xl gradient-primary font-semibold hover:scale-105 transition-transform neon-glow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ loading ? 'Envoi en cours...' : 'Envoyer le message' }}
            </button>

            <div v-if="message" 
                 class="p-4 rounded-xl"
                 :class="messageType === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'">
              {{ message }}
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const loading = ref(false)
const message = ref('')
const messageType = ref('')

const submitForm = async () => {
  loading.value = true
  message.value = ''
  
  try {
    const response = await axios.post('/api/contact', form.value)
    
    if (response.data.success) {
      message.value = 'Message envoyé avec succès ! Je vous répondrai bientôt.'
      messageType.value = 'success'
      
      // Reset form
      form.value = {
        name: '',
        email: '',
        subject: '',
        message: ''
      }
    }
  } catch (error) {
    message.value = 'Erreur lors de l\'envoi. Veuillez réessayer ou me contacter directement par email.'
    messageType.value = 'error'
  } finally {
    loading.value = false
    
    // Clear message after 5 seconds
    setTimeout(() => {
      message.value = ''
    }, 5000)
  }
}
</script>
