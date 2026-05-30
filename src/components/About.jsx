import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="about" ref={ref} style={{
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
        <div style={{ maxWidth: '800px' }}>
          {/* Section title */}
          <motion.h2 variants={itemVariants} style={{
            fontSize: 'var(--text-3xl)',
            fontWeight: 700,
            marginBottom: 'var(--space-12)',
            color: 'var(--color-text)'
          }}>
            About Me
          </motion.h2>

          {/* Personal intro */}
          <motion.p variants={itemVariants} style={{
            fontSize: 'var(--text-lg)',
            color: 'var(--color-text-muted)',
            marginBottom: 'var(--space-8)',
            lineHeight: 1.8,
            fontWeight: 300
          }}>
            I'm a passionate BCA student at Kerala Technological University with a deep interest in Full Stack Development, Software Engineering, and IT Infrastructure. I love solving complex problems and building solutions that make a real impact.
          </motion.p>

          <motion.p variants={itemVariants} style={{
            fontSize: 'var(--text-lg)',
            color: 'var(--color-text-muted)',
            marginBottom: 'var(--space-12)',
            lineHeight: 1.8,
            fontWeight: 300
          }}>
            Currently, I'm focused on mastering modern web development technologies and system design principles. I'm actively seeking internship opportunities to apply my knowledge in a professional setting and contribute to meaningful projects.
          </motion.p>

          {/* Interests section */}
          <motion.div variants={itemVariants}>
            <h3 style={{
              fontSize: 'var(--text-lg)',
              fontWeight: 600,
              marginBottom: 'var(--space-4)',
              color: 'var(--color-accent)'
            }}>
              Interested in:
            </h3>
            <ul style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 'var(--space-4)',
              listStyle: 'none',
              marginBottom: 'var(--space-12)'
            }}>
              {['Full Stack Development', 'Web Applications', 'System Design', 'Cloud Computing', 'Cyber Security', 'DevOps'].map((item, idx) => (
                <li key={idx} style={{
                  fontSize: 'var(--text-base)',
                  color: 'var(--color-text)',
                  padding: 'var(--space-3) var(--space-4)',
                  background: 'var(--color-accent-dim)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid rgba(200, 255, 0, 0.2)',
                  transition: 'all var(--transition)'
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'var(--color-accent-dim)'
                    e.currentTarget.style.borderColor = 'var(--color-accent)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'var(--color-accent-dim)'
                    e.currentTarget.style.borderColor = 'rgba(200, 255, 0, 0.2)'
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Education snippet */}
          <motion.div variants={itemVariants} style={{
            padding: 'var(--space-6)',
            background: 'linear-gradient(135deg, rgba(200, 255, 0, 0.05), rgba(200, 255, 0, 0.02))',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
          }}>
            <h3 style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--color-accent)',
              marginBottom: 'var(--space-2)'
            }}>
              Current Education
            </h3>
            <p style={{
              fontSize: 'var(--text-lg)',
              fontWeight: 600,
              color: 'var(--color-text)',
              marginBottom: 'var(--space-2)'
            }}>
              Bachelor of Computer Applications (BCA)
            </p>
            <p style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-muted)'
            }}>
              Kerala Technological University (KTU), Kerala, India
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

