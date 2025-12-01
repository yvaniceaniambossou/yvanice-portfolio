"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import ProjectCard3D from "./ProjectCard3D"
import { Code, Database, Globe, Palette, Smartphone } from "lucide-react"

const projects = [
  {
    id: "educbest",
    title: "EducBest",
    category: "Application de gestion scolaire",
    description:
      "Application complète de gestion pour écoles avec inscription en ligne, paiement et gestion des classes.",
    longDescription:
      "Développement full-stack d'une plateforme de gestion scolaire moderne permettant aux écoles de gérer efficacement les inscriptions, les paiements en ligne via intégration gateway, et l'administration des classes. Interface responsive avec dashboard admin complet.",
    role: "Développeuse Frontend/Backend",
    period: "Juin-Août 2024",
    technologies: ["Laravel", "PHP", "Flutter", "MySQL", "Dart"],
    features: [
      "Système d'inscription en ligne",
      "Intégration paiement sécurisé",
      "Gestion des classes et élèves",
      "Dashboard administrateur",
      "Application mobile Flutter",
    ],
    icon: Smartphone,
    color: "#00d9ff",
    image: "/school-management-dashboard-interface.jpg",
  },
  {
    id: "deep-learning",
    title: "Modèles Deep Learning",
    category: "Data Science & IA",
    description: "Entraînement et déploiement de modèles de Deep Learning avec TensorFlow et Keras.",
    longDescription:
      "Projet complet de Data Science impliquant la préparation de datasets, l'entraînement de modèles de Deep Learning (CNN, RNN), l'évaluation des performances et la création d'un dashboard interactif de visualisation des métriques et prédictions.",
    role: "Data Scientist & ML Engineer",
    period: "2025",
    technologies: ["TensorFlow", "Keras", "Python", "Pandas", "NumPy", "Matplotlib"],
    features: [
      "Preprocessing de données avancé",
      "Architecture CNN personnalisée",
      "Pipeline d'entraînement automatisé",
      "Dashboard de visualisation",
      "Déploiement API REST",
    ],
    icon: Database,
    color: "#a855f7",
    image: "/deep-learning-neural-network-visualization-dashboa.jpg",
  },
  {
    id: "yowl",
    title: "YOWL",
    category: "Réseau Social",
    description: "Mini réseau social pour collecter, centraliser et afficher les avis utilisateurs.",
    longDescription:
      "Plateforme sociale développée avec Vue.js et Laravel permettant aux utilisateurs de partager leurs avis et expériences. Système de modération, authentification sécurisée, et interface moderne avec interactions en temps réel.",
    role: "Développeuse Full Stack",
    period: "2025",
    technologies: ["Vue.js", "Laravel", "PHP", "MySQL", "Tailwind CSS"],
    features: [
      "Authentification JWT",
      "Système de posts et commentaires",
      "Modération de contenu",
      "Profils utilisateurs",
      "API RESTful",
    ],
    icon: Globe,
    color: "#7df9ff",
    image: "/social-media-platform-interface-with-posts-and-com.jpg",
  },
  {
    id: "graphisme",
    title: "Portfolio Graphique",
    category: "Design & Montage",
    description: "Création d'affiches, flyers et bannières avec Photoshop et Premiere Pro.",
    longDescription:
      "Portfolio de projets de design graphique et montage vidéo réalisés pour diverses entreprises et événements. Identité visuelle, supports marketing, animations et contenus multimédias.",
    role: "Designer Graphique",
    period: "2022",
    technologies: ["Photoshop", "Premiere Pro", "Illustrator", "After Effects"],
    features: [
      "Identité visuelle complète",
      "Supports marketing print",
      "Montage vidéo professionnel",
      "Animations motion design",
      "Retouche photo avancée",
    ],
    icon: Palette,
    color: "#ff006e",
    image: "/graphic-design-portfolio-posters-and-flyers.jpg",
  },
  {
    id: "crud-apps",
    title: "Applications CRUD",
    category: "Développement Web & Mobile",
    description: "Développement d'applications CRUD avec Flutter et Laravel, scripts Python pour data cleaning.",
    longDescription:
      "Collection de mini-projets démontrant la maîtrise des opérations CRUD, du développement mobile avec Flutter, et de l'automatisation avec Python pour le nettoyage et la transformation de données.",
    role: "Développeuse Full Stack",
    period: "2024-2025",
    technologies: ["Flutter", "Laravel", "Python", "Pandas", "MySQL"],
    features: [
      "CRUD complet Flutter",
      "API REST Laravel",
      "Scripts automation Python",
      "Data cleaning avancé",
      "Sync mobile/backend",
    ],
    icon: Code,
    color: "#ffd60a",
    image: "/mobile-app-crud-interface-with-data-tables.jpg",
  },
]

const categories = ["Tous", "Web & Mobile", "Data Science & IA", "Design"]

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("Tous")
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)

  const filteredProjects =
    selectedCategory === "Tous"
      ? projects
      : projects.filter((p) => {
          if (selectedCategory === "Web & Mobile") return ["educbest", "yowl", "crud-apps"].includes(p.id)
          if (selectedCategory === "Data Science & IA") return p.id === "deep-learning"
          if (selectedCategory === "Design") return p.id === "graphisme"
          return true
        })

  return (
    <section id="projects" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Mes Projets</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Découvrez mes réalisations en développement web, mobile, data science et design.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground glow-primary"
                  : "glass text-muted-foreground hover:text-foreground hover:border-primary/50"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              index={index}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-8"
            >
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl" style={{ backgroundColor: `${selectedProject.color}20` }}>
                      <selectedProject.icon className="w-8 h-8" style={{ color: selectedProject.color }} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-foreground">{selectedProject.title}</h3>
                      <p className="text-sm text-muted-foreground">{selectedProject.category}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 glass rounded-lg hover:border-primary/50 transition-all"
                  >
                    <span className="text-2xl">×</span>
                  </button>
                </div>

                {/* Image */}
                <img
                  src={selectedProject.image || "/placeholder.svg"}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover rounded-xl"
                />

                {/* Details */}
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2">DESCRIPTION</h4>
                    <p className="text-base text-foreground text-pretty">{selectedProject.longDescription}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground mb-2">RÔLE</h4>
                      <p className="text-base text-foreground">{selectedProject.role}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground mb-2">PÉRIODE</h4>
                      <p className="text-base text-foreground">{selectedProject.period}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2">TECHNOLOGIES</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="px-3 py-1 glass rounded-lg text-sm font-medium text-foreground">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2">FONCTIONNALITÉS CLÉS</h4>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-base text-foreground">
                          <span className="text-primary mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
