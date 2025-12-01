"use client"

import { motion } from "framer-motion"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import { useRef } from "react"
import type * as THREE from "three"

function RotatingIcon({ position, text, color }: { position: [number, number, number]; text: string; color: string }) {
  const meshRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
      <group ref={meshRef} position={position}>
        <mesh>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  )
}

function Skills3DScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d9ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#a855f7" />
      <RotatingIcon position={[-3, 2, 0]} text="JS" color="#00d9ff" />
      <RotatingIcon position={[3, 2, 0]} text="PY" color="#a855f7" />
      <RotatingIcon position={[-3, -2, 0]} text="ML" color="#7df9ff" />
      <RotatingIcon position={[3, -2, 0]} text="DB" color="#ffd60a" />
      <RotatingIcon position={[0, 0, -2]} text="AI" color="#ff006e" />
    </Canvas>
  )
}

const skillCategories = [
  {
    title: "Développement",
    color: "#00d9ff",
    skills: [
      { name: "HTML/CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "PHP", level: 85 },
      { name: "Laravel", level: 90 },
      { name: "Flutter/Dart", level: 85 },
      { name: "Vue.js", level: 80 },
      { name: "Python", level: 90 },
    ],
  },
  {
    title: "Data & IA",
    color: "#a855f7",
    skills: [
      { name: "Pandas", level: 85 },
      { name: "NumPy", level: 85 },
      { name: "Machine Learning", level: 80 },
      { name: "Deep Learning", level: 75 },
      { name: "TensorFlow", level: 75 },
      { name: "Keras", level: 75 },
      { name: "Visualisation", level: 85 },
    ],
  },
  {
    title: "Outils & Design",
    color: "#7df9ff",
    skills: [
      { name: "Git/GitHub", level: 90 },
      { name: "Figma", level: 75 },
      { name: "VS Code", level: 95 },
      { name: "Photoshop", level: 80 },
      { name: "Premiere Pro", level: 75 },
      { name: "MySQL", level: 85 },
    ],
  },
  {
    title: "Cybersécurité",
    color: "#ffd60a",
    skills: [
      { name: "OWASP", level: 70 },
      { name: "Sécurité Apps Web", level: 75 },
      { name: "Analyse Vulnérabilités", level: 70 },
      { name: "API Testing (Postman)", level: 85 },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-10">
        <Skills3DScene />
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
            <span className="gradient-text">Compétences</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Un éventail de technologies et d'outils que je maîtrise pour créer des solutions innovantes.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.6 }}
              className="glass rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Glow Effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500 -z-10"
                style={{ backgroundColor: category.color }}
              />

              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                <h3 className="text-2xl font-bold text-foreground">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.1 + index * 0.05 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                      <span className="text-xs text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: catIndex * 0.1 + index * 0.05 + 0.2, duration: 0.8 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 glass rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Certifications & Formations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Postman API Testing", year: "2025", org: "Postman" },
              { name: "Développeuse Data IA", year: "2025", org: "Coding Academy by Epitech" },
              { name: "Apps Web & Mobile", year: "2024", org: "Best Experts-Conseils" },
              { name: "Graphisme & Montage", year: "2022", org: "Best Experts-Conseils" },
              { name: "Art Oratoire & Interview", year: "2020", org: "Club RFI" },
            ].map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-secondary rounded-xl p-4 border border-border hover:border-primary/50 transition-all"
              >
                <div className="text-xs text-muted-foreground mb-1">{cert.year}</div>
                <div className="text-base font-semibold text-foreground mb-1">{cert.name}</div>
                <div className="text-xs text-muted-foreground">{cert.org}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
