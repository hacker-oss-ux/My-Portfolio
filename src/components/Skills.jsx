import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const skillCategories = [
    {
      title: 'Languages',
      skills: ['C', 'C++', 'Java', 'Python', 'JavaScript']
    },
    {
      title: 'Frontend',
      skills: ['HTML', 'CSS', 'React', 'Framer Motion', 'Tailwind CSS']
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'Java', 'Python']
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'VS Code', 'Linux', 'MySQL', 'MongoDB']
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

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    },
    hover: {
      y: -4,
      transition: { duration: 0.3 }
    }
  }

  return (
    <section id="skills" ref={ref} style={{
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
          Technical Skills
        </motion.h2>

        {/* Skills grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 'var(--space-8)'
        }}>
          {skillCategories.map((category, categoryIdx) => (
            <motion.div
              key={categoryIdx}
              variants={itemVariants}
              style={{
                padding: 'var(--space-8)',
                background: 'linear-gradient(135deg, rgba(200, 255, 0, 0.03), rgba(200, 255, 0, 0.01))',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                backdropFilter: 'blur(10px)',
                transition: 'all var(--transition)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--color-accent)'
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(200, 255, 0, 0.08), rgba(200, 255, 0, 0.03))'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(200, 255, 0, 0.03), rgba(200, 255, 0, 0.01))'
              }}
            >
              <h3 style={{
                fontSize: 'var(--text-lg)',
                fontWeight: 600,
                color: 'var(--color-accent)',
                marginBottom: 'var(--space-6)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                {category.title}
              </h3>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--space-3)'
              }}>
                {category.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skillIdx}
                    variants={skillVariants}
                    whileHover="hover"
                    style={{
                      padding: 'var(--space-2) var(--space-4)',
                      background: 'rgba(200, 255, 0, 0.1)',
                      border: '1px solid rgba(200, 255, 0, 0.3)',
                      borderRadius: 'var(--radius-md)',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 500,
                      color: 'var(--color-text)',
                      transition: 'all var(--transition)',
                      cursor: 'default'
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Proficiency note */}
        <motion.div
          variants={itemVariants}
          style={{
            marginTop: 'var(--space-16)',
            padding: 'var(--space-6)',
            background: 'var(--color-accent-dim)',
            border: '1px solid rgba(200, 255, 0, 0.2)',
            borderRadius: 'var(--radius-lg)',
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-muted)',
            maxWidth: '600px'
          }}
        >
          <p style={{ margin: 0 }}>
            <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Note:</span> I'm constantly learning and expanding my skillset. These are the technologies I'm currently proficient in or actively learning.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
