import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const projects = [
    {
      year: '2026',
      title: 'Portfolio Website',
      description: 'A premium, fully responsive portfolio showcasing my work with smooth animations, glassmorphism effects, and Three.js 3D elements.',
      tech: ['React', 'Vite', 'Framer Motion', 'Three.js', 'Tailwind CSS'],
      github: 'https://github.com',
      live: 'https://ajaygirish.dev',
      featured: true
    },
    {
      year: '2025',
      title: 'Student Management System',
      description: 'A comprehensive Java-based application for managing student records with a MySQL database backend. Features include CRUD operations and user authentication.',
      tech: ['Java', 'MySQL', 'Swing GUI', 'JDBC'],
      github: 'https://github.com',
      live: null
    },
    {
      year: '2025',
      title: 'Weather Application',
      description: 'Real-time weather application built with React that fetches live data from an API. Includes location search, weather forecasts, and beautiful UI.',
      tech: ['React', 'JavaScript', 'REST API', 'CSS'],
      github: 'https://github.com',
      live: 'https://weather-app-demo.com'
    },
    {
      year: '2024',
      title: 'Task Management App',
      description: 'A full-stack task management application with user authentication, real-time updates, and a clean, intuitive interface.',
      tech: ['Node.js', 'Express', 'MongoDB', 'React'],
      github: 'https://github.com',
      live: null
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="projects" ref={ref} style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: 'var(--space-20) var(--space-6)',
      borderTop: '1px solid var(--color-border)',
      position: 'relative'
    }}>
      <motion.div
        className="container-wide"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Section title */}
        <motion.h2 variants={itemVariants} style={{
          fontSize: 'var(--text-3xl)',
          fontWeight: 700,
          marginBottom: 'var(--space-16)',
          color: 'var(--color-text)'
        }}>
          Featured Projects
        </motion.h2>

        {/* Projects grid */}
        <div style={{
          display: 'grid',
          gap: 'var(--space-8)'
        }}>
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              style={{
                padding: 'var(--space-8)',
                background: project.featured
                  ? 'linear-gradient(135deg, rgba(200, 255, 0, 0.08), rgba(200, 255, 0, 0.02))'
                  : 'linear-gradient(135deg, rgba(200, 255, 0, 0.02), rgba(200, 255, 0, 0.01))',
                border: project.featured
                  ? '1px solid var(--color-accent)'
                  : '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                backdropFilter: 'blur(10px)',
                transition: 'all var(--transition)',
                cursor: 'default'
              }}
              onMouseEnter={e => {
                if (!project.featured) {
                  e.currentTarget.style.borderColor = 'var(--color-accent)'
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(200, 255, 0, 0.08), rgba(200, 255, 0, 0.02))'
                }
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={e => {
                if (!project.featured) {
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(200, 255, 0, 0.02), rgba(200, 255, 0, 0.01))'
                }
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: 'var(--space-6)',
                flexWrap: 'wrap',
                gap: 'var(--space-4)'
              }}>
                <div>
                  {project.featured && (
                    <span style={{
                      display: 'inline-block',
                      padding: 'var(--space-2) var(--space-4)',
                      background: 'var(--color-accent)',
                      color: '#000',
                      borderRadius: 'var(--radius-md)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      marginBottom: 'var(--space-4)'
                    }}>
                      Featured
                    </span>
                  )}
                  <div style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 'var(--space-4)',
                    marginBottom: 'var(--space-2)'
                  }}>
                    <span style={{
                      fontSize: 'var(--text-sm)',
                      fontWeight: 600,
                      color: 'var(--color-text-muted)',
                      letterSpacing: '0.05em'
                    }}>
                      {project.year}
                    </span>
                    <h3 style={{
                      fontSize: 'var(--text-xl)',
                      fontWeight: 600,
                      color: 'var(--color-text)',
                      margin: 0
                    }}>
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>

              <p style={{
                fontSize: 'var(--text-base)',
                color: 'var(--color-text-muted)',
                marginBottom: 'var(--space-6)',
                lineHeight: 1.7
              }}>
                {project.description}
              </p>

              {/* Tech stack */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--space-3)',
                marginBottom: 'var(--space-6)'
              }}>
                {project.tech.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    style={{
                      padding: 'var(--space-2) var(--space-4)',
                      background: 'rgba(200, 255, 0, 0.1)',
                      border: '1px solid rgba(200, 255, 0, 0.3)',
                      borderRadius: 'var(--radius-md)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 500,
                      color: 'var(--color-text)'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div style={{
                display: 'flex',
                gap: 'var(--space-4)',
                alignItems: 'center'
              }}>
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 2 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-2)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-accent)',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all var(--transition)',
                    cursor: 'none'
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  <FiGithub size={16} /> View Code
                </motion.a>

                {project.live && (
                  <>
                    <span style={{ color: 'var(--color-border)' }}>•</span>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 2 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-2)',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-accent)',
                        fontWeight: 600,
                        textDecoration: 'none',
                        transition: 'all var(--transition)',
                        cursor: 'none'
                      }}
                      onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                    >
                      <FiExternalLink size={16} /> Live Demo
                    </motion.a>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
