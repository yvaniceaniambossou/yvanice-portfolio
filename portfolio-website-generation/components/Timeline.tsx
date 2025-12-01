"use client"

import { motion } from "framer-motion"
import { GraduationCap, Briefcase, Award, Target } from "lucide-react"

const timelineEvents = [
  {
    year: "2020",
    title: "Club RFI",
    description: "Formation en Art Oratoire & Interview",
    icon: Award,
    color: "#00d9ff",
  },
  {
    year: "2022",
    title: "Graphisme & Montage",
    description: "Formation professionnelle chez Best Experts-Conseils",
    icon: Briefcase,
    color: "#a855f7",
  },
  {
    year: "2022-2025",
    title: "Licence Génie Télécoms et TIC",
    description: "Université Catholique de l'Afrique de l'Ouest (UCAO), Cotonou",
    icon: GraduationCap,
    color: "#7df9ff",
  },
  {
    year: "2024",
    title: "Conception d'Apps Web & Mobile",
    description: "Formation Best Experts-Conseils",
    icon: Award,
    color: "#ffd60a",
  },
  {
    year: "2024",
    title: "Stage Département Web",
    description: "Best Experts Conseils - Développement EducBest",
    icon: Briefcase,
    color: "#ff006e",
  },
  {
    year: "2025",
    title: "Développeuse Data IA",
    description: "Coding Academy by Epitech",
    icon: GraduationCap,
    color: "#00d9ff",
  },
  {
    year: "2025",
    title: "Certificat Postman",
    description: "API Testing & Development",
    icon: Award,
    color: "#a855f7",
  },
  {
    year: "Futur",
    title: "Master en Cybersécurité",
    description: "Objectif: Approfondir les compétences en sécurité informatique",
    icon: Target,
    color: "#7df9ff",
  },
]

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Mon Parcours</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Un aperçu de mon évolution académique et professionnelle dans le monde de la tech.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-neon" />

          {/* Events */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={`${event.year}-${event.title}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col md:gap-8`}
              >
                {/* Content */}
                <div
                  className={`w-full md:w-[calc(50%-4rem)] ${index % 2 === 0 ? "md:text-right" : "md:text-left"} mb-4 md:mb-0`}
                >
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="glass rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
                  >
                    {/* Glow Effect */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 -z-10"
                      style={{ backgroundColor: event.color }}
                    />

                    <div
                      className="flex items-start gap-3 mb-2"
                      style={{ flexDirection: index % 2 === 0 ? "row-reverse" : "row" }}
                    >
                      <div className="p-2 rounded-lg" style={{ backgroundColor: `${event.color}20` }}>
                        <event.icon className="w-5 h-5" style={{ color: event.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-mono text-muted-foreground mb-1" style={{ color: event.color }}>
                          {event.year}
                        </div>
                        <h3 className="text-lg font-bold text-foreground mb-2 text-balance">{event.title}</h3>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground text-pretty">{event.description}</p>
                  </motion.div>
                </div>

                {/* Center Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-background z-10"
                  style={{ backgroundColor: event.color }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2, delay: index * 0.2 }}
                    className="absolute inset-0 rounded-full opacity-50"
                    style={{ backgroundColor: event.color }}
                  />
                </motion.div>

                {/* Spacer */}
                <div className="hidden md:block w-[calc(50%-4rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
