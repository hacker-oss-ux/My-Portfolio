import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'

export default function Hero() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  }

  const scrollIndicatorVariants = {
    hidden: { opacity: 0, y: 0 },
    visible: { 
      opacity: [0, 1, 0],
      y: [0, 8, 0],
      transition: { duration: 2, repeat: Infinity }
    }
  }

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '80px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Gradient background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(600px at 50% 50%, rgba(200, 255, 0, 0.05), transparent)',
        pointerEvents: 'none'
      }} />

      <motion.div
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}
      >
        {/* Greeting */}
        <motion.div variants={itemVariants}>
          <p style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-accent)',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 'var(--space-4)'
          }}>
            Welcome to my portfolio
          </p>
        </motion.div>

        {/* Main heading */}
        <motion.h1 variants={itemVariants} style={{
          fontSize: 'var(--text-hero)',
          fontWeight: 800,
          marginBottom: 'var(--space-6)',
          background: 'linear-gradient(135deg, #e8e8e8 0%, #aaa 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.02em'
        }}>
          Hi, I'm Ajay
        </motion.h1>

        {/* Subtitle */}
        <motion.div variants={itemVariants}>
          <p style={{
            fontSize: 'var(--text-xl)',
            color: 'var(--color-text-muted)',
            maxWidth: '700px',
            margin: '0 auto var(--space-8)',
            lineHeight: 1.6,
            fontWeight: 400
          }}>
            An aspiring <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>IT Specialist</span> and <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Full Stack Developer</span> passionate about building digital experiences and solving real-world problems through technology.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          style={{
            display: 'flex',
            gap: 'var(--space-4)',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: 'var(--space-16)'
          }}
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: 'var(--space-4) var(--space-8)',
              background: 'var(--color-accent)',
              color: '#000',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: 'var(--text-sm)',
              cursor: 'none',
              border: '1px solid var(--color-accent)',
              transition: 'all var(--transition)',
              textDecoration: 'none',
              display: 'inline-block'
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#b3e600'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--color-accent)'}
          >
            Get in touch
          </motion.a>

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: 'var(--space-4) var(--space-8)',
              background: 'transparent',
              color: 'var(--color-text)',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              fontSize: 'var(--text-sm)',
              cursor: 'none',
              border: '1px solid var(--color-border)',
              transition: 'all var(--transition)',
              textDecoration: 'none',
              display: 'inline-block'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--color-accent)'
              e.currentTarget.style.color = 'var(--color-accent)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--color-border)'
              e.currentTarget.style.color = 'var(--color-text)'
            }}
          >
            View my work
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          style={{
            display: 'flex',
            gap: 'var(--space-6)',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 'var(--space-12)'
          }}
        >
          {[
            { icon: FiGithub, href: 'https://github.com', label: 'GitHub' },
            { icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: FiMail, href: 'mailto:hello@ajaygirish.dev', label: 'Email' }
          ].map(({ icon: Icon, href, label }, idx) => (
            <motion.a
              key={idx}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              style={{
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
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
              title={label}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      {!scrolled && (
        <motion.div
          variants={scrollIndicatorVariants}
          initial="hidden"
          animate="visible"
          style={{
            position: 'absolute',
            bottom: '40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            cursor: 'none'
          }}
        >
          <FiArrowDown size={20} />
        </motion.div>
      )}
    </section>
  )
}
