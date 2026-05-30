import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const experiences = [
    {
      period: '2024 - Present',
      title: 'Web Development Enthusiast',
      company: 'Self-Directed Learning',
      description: 'Building various web applications and learning modern development practices. Working with React, Node.js, and exploring cloud technologies.',
      achievements: [
        'Developed multiple full-stack projects',
        'Mastered React and component architecture',
        'Learned backend development with Node.js'
      ]
    },
    {
      period: '2023 - 2024',
      title: 'Computer Science Student',
      company: 'Kerala Technological University',
      description: 'Pursuing BCA degree with focus on software development and IT infrastructure.',
      achievements: [
        'Completed core programming courses',
        'Participated in academic projects',
        'Built foundation in data structures and algorithms'
      ]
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="experience" ref={ref} style={{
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
        <motion.h2 variants={itemVariants} style={{
          fontSize: 'var(--text-3xl)',
          fontWeight: 700,
          marginBottom: 'var(--space-16)',
          color: 'var(--color-text)'
        }}>
          Experience & Work
        </motion.h2>

        <div style={{
          display: 'grid',
          gap: 'var(--space-8)',
          maxWidth: '900px'
        }}>
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              style={{
                padding: 'var(--space-8)',
                background: 'linear-gradient(135deg, rgba(200, 255, 0, 0.03), rgba(200, 255, 0, 0.01))',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '3px solid var(--color-accent)',
                transition: 'all var(--transition)',
                cursor: 'default'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(200, 255, 0, 0.08), rgba(200, 255, 0, 0.02))'
                e.currentTarget.style.borderColor = 'var(--color-accent)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(200, 255, 0, 0.03), rgba(200, 255, 0, 0.01))'
                e.currentTarget.style.borderColor = 'var(--color-border)'
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: 'var(--space-4)',
                flexWrap: 'wrap',
                gap: 'var(--space-4)'
              }}>
                <div>
                  <h3 style={{
                    fontSize: 'var(--text-lg)',
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    margin: 0
                  }}>
                    {exp.title}
                  </h3>
                  <p style={{
                    fontSize: 'var(--text-base)',
                    color: 'var(--color-accent)',
                    fontWeight: 500,
                    margin: 'var(--space-2) 0 0 0'
                  }}>
                    {exp.company}
                  </p>
                </div>
                <span style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-muted)',
                  fontWeight: 500,
                  whiteSpace: 'nowrap'
                }}>
                  {exp.period}
                </span>
              </div>

              <p style={{
                fontSize: 'var(--text-base)',
                color: 'var(--color-text-muted)',
                marginBottom: 'var(--space-4)',
                lineHeight: 1.6
              }}>
                {exp.description}
              </p>

              <ul style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-2)'
              }}>
                {exp.achievements.map((achievement, achIdx) => (
                  <li key={achIdx} style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-muted)',
                    paddingLeft: 'var(--space-6)',
                    position: 'relative'
                  }}>
                    <span style={{
                      position: 'absolute',
                      left: 0,
                      color: 'var(--color-accent)',
                      fontWeight: 600
                    }}>
                      ▸
                    </span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
