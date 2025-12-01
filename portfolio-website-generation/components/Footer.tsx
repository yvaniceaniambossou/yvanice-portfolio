"use client"

import { Mail, Phone, Github, Linkedin, Heart } from "lucide-react"
import { motion } from "framer-motion"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Phone, href: "tel:+2290141612828", label: "+229 0141612828" },
    { icon: Mail, href: "mailto:marie-conceptia.aniambossou@epitech.eu", label: "Email" },
    { icon: Github, href: "https://github.com/yvaniceaniambossou", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/yvaniceaniambossou/", label: "LinkedIn" },
  ]

  return (
    <footer className="relative glass border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold gradient-text">MC_ANIAMBOSSOU</h3>
            <p className="text-sm text-muted-foreground text-pretty">
              Développeuse Data IA passionnée par l'innovation technologique et le développement du Bénin.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Navigation</h4>
            <div className="flex flex-col gap-2">
              {["Accueil", "À propos", "Projets", "Compétences", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace("à propos", "about")}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Contact</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 glass rounded-lg hover:border-primary/50 hover:glow-primary transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Marie-Conceptia ANIAMBOSSOU. Tous droits réservés.
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              Fait avec <Heart className="w-4 h-4 text-primary fill-primary" /> au Bénin
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
