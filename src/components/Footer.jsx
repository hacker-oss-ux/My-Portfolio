import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  }

  return (
    <footer style={{
      borderTop: '1px solid var(--color-border)',
      background: 'linear-gradient(180deg, var(--color-bg) 0%, rgba(10, 10, 10, 0.8) 100%)',
      padding: 'var(--space-16) var(--space-6)',
      position: 'relative'
    }}>
      <motion.div
        className="container-wide"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '0px 0px -200px 0px' }}
      >
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'var(--space-12)',
          marginBottom: 'var(--space-12)'
        }}>
          {/* Branding */}
          <motion.div variants={itemVariants}>
            <a href="#" style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              marginBottom: 'var(--space-6)',
              textDecoration: 'none'
            }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="6" fill="var(--color-accent)" />
                <text x="5" y="24" fontSize="20" fontFamily="Cabinet Grotesk, sans-serif"
                  fill="#000" fontWeight="800">AG</text>
              </svg>
              <span style={{
                fontSize: 'var(--text-lg)',
                fontWeight: 700,
                color: 'var(--color-text)'
              }}>
                Ajay Girish
              </span>
            </a>
            <p style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-muted)',
              lineHeight: 1.6
            }}>
              BCA Student & Full Stack Developer<br />
              Based in Kerala, India
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 700,
              color: 'var(--color-accent)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 'var(--space-4)'
            }}>
              Quick Links
            </h3>
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)'
            }}>
              {[
                { label: 'Home', href: '#hero' },
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Contact', href: '#contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-muted)',
                    textDecoration: 'none',
                    transition: 'color var(--transition)'
                  }}
                    onMouseEnter={e => e.target.style.color = 'var(--color-accent)'}
                    onMouseLeave={e => e.target.style.color = 'var(--color-text-muted)'}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={itemVariants}>
            <h3 style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 700,
              color: 'var(--color-accent)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: 'var(--space-4)'
            }}>
              Resources
            </h3>
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)'
            }}>
              {[
                { label: 'GitHub', href: 'https://github.com' },
                { label: 'LinkedIn', href: 'https://linkedin.com' },
                { label: 'Email', href: 'mailto:hello@ajaygirish.dev' }
              ].map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-muted)',
                    textDecoration: 'none',
                    transition: 'color var(--transition)'
                  }}
                    onMouseEnter={e => e.target.style.color = 'var(--color-accent)'}
                    onMouseLeave={e => e.target.style.color = 'var(--color-text-muted)'}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: 'var(--color-border)',
          marginBottom: 'var(--space-8)'
        }} />

        {/* Bottom section */}
        <motion.div
          variants={itemVariants}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--space-8)'
          }}
        >
          <div>
            <p style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-muted)',
              margin: 0
            }}>
              © {currentYear} Ajay Girish. All rights reserved.
            </p>
            <p style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-faint)',
              margin: 'var(--space-2) 0 0 0'
            }}>
              Built with React • Vite • Framer Motion • Three.js
            </p>
          </div>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            style={{
              width: 40,
              height: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              background: 'transparent',
              color: 'var(--color-text)',
              cursor: 'none',
              transition: 'all var(--transition)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--color-accent)'
              e.currentTarget.style.background = 'var(--color-accent-dim)'
              e.currentTarget.querySelector('svg').style.color = 'var(--color-accent)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--color-border)'
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.querySelector('svg').style.color = 'var(--color-text)'
            }}
            title="Back to top"
          >
            <FiArrowUp size={18} />
          </motion.button>
        </motion.div>
      </motion.div>
    </footer>
  )
}
