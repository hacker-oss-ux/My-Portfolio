import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiAward, FiExternalLink } from 'react-icons/fi'

export default function Certifications() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const certifications = [
    {
      title: 'React Fundamentals',
      issuer: 'Frontend Masters',
      date: 'Dec 2024',
      category: 'Web Development',
      credential: 'https://frontendmasters.com',
      icon: '⚛️'
    },
    {
      title: 'JavaScript Algorithms & Data Structures',
      issuer: 'FreeCodeCamp',
      date: 'Nov 2024',
      category: 'Programming',
      credential: 'https://freecodecamp.org',
      icon: '📘'
    },
    {
      title: 'Git & GitHub Essentials',
      issuer: 'LinkedIn Learning',
      date: 'Oct 2024',
      category: 'Version Control',
      credential: 'https://linkedin.com',
      icon: '🐙'
    },
    {
      title: 'Responsive Web Design',
      issuer: 'FreeCodeCamp',
      date: 'Sep 2024',
      category: 'Web Development',
      credential: 'https://freecodecamp.org',
      icon: '📱'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="certifications" ref={ref} style={{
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
          Certifications & Achievements
        </motion.h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'var(--space-8)'
        }}>
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              style={{
                padding: 'var(--space-8)',
                background: 'linear-gradient(135deg, rgba(200, 255, 0, 0.03), rgba(200, 255, 0, 0.01))',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                flexDirection: 'column',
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
                fontSize: '2.5rem',
                marginBottom: 'var(--space-4)'
              }}>
                {cert.icon}
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                marginBottom: 'var(--space-2)'
              }}>
                <FiAward size={16} style={{ color: 'var(--color-accent)' }} />
                <span style={{
                  fontSize: 'var(--text-xs)',
                  fontWeight: 600,
                  color: 'var(--color-accent)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  {cert.category}
                </span>
              </div>

              <h3 style={{
                fontSize: 'var(--text-lg)',
                fontWeight: 600,
                color: 'var(--color-text)',
                marginBottom: 'var(--space-2)',
                lineHeight: 1.3
              }}>
                {cert.title}
              </h3>

              <p style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--color-text-muted)',
                marginBottom: 'var(--space-4)',
                flex: 1
              }}>
                {cert.issuer}
              </p>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-text-faint)',
                  fontWeight: 500
                }}>
                  {cert.date}
                </span>
                <motion.a
                  href={cert.credential}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 2 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 32,
                    height: 32,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-accent)',
                    transition: 'all var(--transition)',
                    cursor: 'none'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'var(--color-accent-dim)'
                    e.currentTarget.style.borderColor = 'var(--color-accent)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.borderColor = 'var(--color-border)'
                  }}
                >
                  <FiExternalLink size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info box */}
        <motion.div
          variants={itemVariants}
          style={{
            marginTop: 'var(--space-16)',
            padding: 'var(--space-6)',
            background: 'var(--color-accent-dim)',
            border: '1px solid rgba(200, 255, 0, 0.2)',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center'
          }}
        >
          <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
            I'm continuously learning and pursuing relevant certifications to stay updated with latest technologies.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
