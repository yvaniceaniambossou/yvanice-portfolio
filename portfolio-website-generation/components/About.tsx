"use client"

import { motion } from "framer-motion"
import { GraduationCap, Briefcase, Code } from "lucide-react"
import { Canvas } from "@react-three/fiber"
import { Float } from "@react-three/drei"

function Floating3DCard({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh position={position}>
        <boxGeometry args={[1, 1, 0.1]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
    </Float>
  )
}

function About3DScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d9ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#a855f7" />
      <Floating3DCard position={[-2, 1, 0]} color="#00d9ff" />
      <Floating3DCard position={[2, -1, 0]} color="#a855f7" />
      <Floating3DCard position={[0, 0, -1]} color="#7df9ff" />
    </Canvas>
  )
}

const aboutCards = [
  {
    icon: GraduationCap,
    title: "Parcours Académique",
    description:
      "Licence en Génie Télécoms et TIC (UCAO Cotonou, 2022-2025) et formation intensive en Data IA (Coding Academy by Epitech, 2025). Objectif: Master en cybersécurité.",
    color: "#00d9ff",
  },
  {
    icon: Briefcase,
    title: "Expériences Professionnelles",
    description:
      "Stage département web chez Best Experts-Conseils (EducBest). Développement d'applications avec YOWL. Création de solutions innovantes en data et web.",
    color: "#a855f7",
  },
  {
    icon: Code,
    title: "Compétences Techniques",
    description:
      "Développement Full Stack (Laravel, Flutter, Vue.js), Data Science & IA (TensorFlow, Keras, Machine Learning), Design (Photoshop, Premiere Pro).",
    color: "#7df9ff",
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-20">
        <About3DScene />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">À Propos</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Étudiante motivée en Data & Intelligence Artificielle, passionnée par la technologie, le développement
            informatique et l'innovation. Dotée d'une expérience pratique grâce à des stages et projets, je vise à
            intégrer des environnements stimulants pour renforcer mes compétences en data science, cybersécurité et IA.
            Je souhaite contribuer au développement technologique du Bénin.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {aboutCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Glow Effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 -z-10"
                style={{ backgroundColor: card.color }}
              />

              {/* Icon */}
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: `${card.color}20` }}
              >
                <card.icon className="w-8 h-8" style={{ color: card.color }} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3 text-balance">{card.title}</h3>
              <p className="text-sm text-muted-foreground text-pretty leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { value: "5+", label: "Projets Réalisés" },
            { value: "3+", label: "Années d'Études" },
            { value: "10+", label: "Technologies Maîtrisées" },
            { value: "100%", label: "Motivation" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="glass rounded-xl p-6 text-center hover:border-primary/50 transition-all"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
