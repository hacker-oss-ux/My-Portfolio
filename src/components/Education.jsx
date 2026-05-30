import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiAward } from 'react-icons/fi'

export default function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const education = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Kerala Technological University (KTU)',
      location: 'Kerala, India',
      year: '2023 - 2026',
      status: 'Currently Pursuing',
      highlights: ['Full Stack Development', 'Data Structures', 'Database Management', 'Software Engineering']
    },
    {
      degree: 'Higher Secondary',
      institution: 'Kerala Board of Education',
      location: 'Kerala, India',
      year: '2021 - 2023',
      status: 'Completed',
      highlights: ['Science Stream', 'Physics, Chemistry, Mathematics', 'Computer Science']
    },
    {
      degree: 'Secondary Education',
      institution: 'Kerala Board of Education',
      location: 'Kerala, India',
      year: '2019 - 2021',
      status: 'Completed',
      highlights: ['Strong foundation in academics', 'Participated in tech clubs']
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
    <section id="education" ref={ref} style={{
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
          Education
        </motion.h2>

        <div style={{
          display: 'grid',
          gap: 'var(--space-8)',
          maxWidth: '900px',
          position: 'relative',
          paddingLeft: 'var(--space-8)'
        }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute',
            left: 'calc(var(--space-4) - 1px)',
            top: 0,
            bottom: 0,
            width: '1px',
            background: 'linear-gradient(180deg, var(--color-accent) 0%, transparent 100%)',
            pointerEvents: 'none'
          }} />

          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              style={{
                position: 'relative',
                paddingLeft: 'var(--space-8)'
              }}
            >
              {/* Timeline dot */}
              <div style={{
                position: 'absolute',
                left: 'calc(var(--space-4) * -1 - 6px)',
                top: 'var(--space-4)',
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: 'var(--color-accent)',
                border: '2px solid var(--color-bg)',
                boxShadow: '0 0 0 2px var(--color-accent)'
              }} />

              <div style={{
                padding: 'var(--space-8)',
                background: 'linear-gradient(135deg, rgba(200, 255, 0, 0.03), rgba(200, 255, 0, 0.01))',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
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
                      margin: 0,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-3)'
                    }}>
                      <FiAward size={20} style={{ color: 'var(--color-accent)' }} />
                      {edu.degree}
                    </h3>
                    <p style={{
                      fontSize: 'var(--text-base)',
                      color: 'var(--color-accent)',
                      fontWeight: 500,
                      margin: 'var(--space-2) 0 0 0'
                    }}>
                      {edu.institution}
                    </p>
                    <p style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-muted)',
                      margin: 'var(--space-1) 0 0 0'
                    }}>
                      {edu.location}
                    </p>
                  </div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    whiteSpace: 'nowrap'
                  }}>
                    <span style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-muted)',
                      fontWeight: 500
                    }}>
                      {edu.year}
                    </span>
                    <span style={{
                      fontSize: 'var(--text-xs)',
                      color: 'var(--color-accent)',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginTop: 'var(--space-2)',
                      padding: 'var(--space-1) var(--space-3)',
                      background: 'var(--color-accent-dim)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid rgba(200, 255, 0, 0.3)'
                    }}>
                      {edu.status}
                    </span>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: 'var(--space-3)',
                  marginTop: 'var(--space-4)'
                }}>
                  {edu.highlights.map((highlight, hIdx) => (
                    <span key={hIdx} style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text)',
                      padding: 'var(--space-2) var(--space-3)',
                      background: 'rgba(200, 255, 0, 0.1)',
                      border: '1px solid rgba(200, 255, 0, 0.2)',
                      borderRadius: 'var(--radius-md)',
                      textAlign: 'center'
                    }}>
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
