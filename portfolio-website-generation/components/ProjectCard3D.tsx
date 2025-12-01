"use client"

import type React from "react"

import { useRef, useState } from "react"
import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"

interface ProjectCard3DProps {
  project: {
    id: string
    title: string
    category: string
    description: string
    technologies: string[]
    icon: React.ElementType
    color: string
    image: string
  }
  index: number
  onClick: () => void
}

export default function ProjectCard3D({ project, index, onClick }: ProjectCard3DProps) {
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const mouseX = e.clientX - centerX
    const mouseY = e.clientY - centerY

    const rotateYValue = (mouseX / rect.width) * 20
    const rotateXValue = -(mouseY / rect.height) * 20

    setRotateX(rotateXValue)
    setRotateY(rotateYValue)
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.1s ease-out",
      }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="glass rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 h-full">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `linear-gradient(135deg, ${project.color}40, transparent)`,
            }}
          />

          {/* Icon Badge */}
          <div
            className="absolute top-4 right-4 p-3 rounded-xl backdrop-blur-md"
            style={{ backgroundColor: `${project.color}30` }}
          >
            <project.icon className="w-6 h-6" style={{ color: project.color }} />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-1 text-balance">{project.title}</h3>
            <p className="text-sm text-muted-foreground">{project.category}</p>
          </div>

          <p className="text-sm text-muted-foreground text-pretty line-clamp-3">{project.description}</p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 bg-secondary rounded-md text-xs font-medium text-secondary-foreground"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-2 py-1 bg-secondary rounded-md text-xs font-medium text-secondary-foreground">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>

          {/* View Button */}
          <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
            <span>Voir le projet</span>
            <ExternalLink className="w-4 h-4" />
          </div>
        </div>

        {/* Glow Effect */}
        <div
          className="absolute -inset-0.5 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10 rounded-2xl"
          style={{ backgroundColor: project.color }}
        />
      </div>
    </motion.div>
  )
}
