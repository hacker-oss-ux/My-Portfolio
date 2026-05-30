import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? 'var(--space-3) var(--space-6)' : 'var(--space-6) var(--space-6)',
        background: scrolled ? 'rgba(10,10,10,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--color-border)' : 'none',
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <motion.a
          href="#hero"
          whileHover={{ scale: 1.05 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            textDecoration: 'none'
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-label="Ajay Girish logo">
            <rect width="32" height="32" rx="6" fill="var(--color-accent)" />
            <text x="5" y="24" fontSize="20" fontFamily="Cabinet Grotesk, sans-serif" fill="#000" fontWeight="800">
              AG
            </text>
          </svg>
        </motion.a>

        {/* Desktop nav */}
        <nav style={{
          display: 'flex',
          gap: 'var(--space-8)',
          alignItems: 'center'
        }}>
          {links.map(l => (
            <motion.a
              key={l.href}
              href={l.href}
              whileHover={{ color: 'var(--color-accent)' }}
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--color-text-muted)',
                fontWeight: 500,
                letterSpacing: '0.02em',
                transition: 'color var(--transition)',
                textDecoration: 'none'
              }}
            >
              {l.label}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              padding: 'var(--space-2) var(--space-4)',
              border: '1px solid var(--color-accent)',
              color: 'var(--color-accent)',
              borderRadius: 'var(--radius-full)',
              transition: 'all var(--transition)',
              textDecoration: 'none',
              cursor: 'none'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--color-accent)'
              e.currentTarget.style.color = '#000'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = 'var(--color-accent)'
            }}
          >
            Hire me
          </motion.a>
        </nav>

        {/* Mobile menu button */}
        <motion.button
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(o => !o)}
          style={{
            width: 40,
            height: 40,
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'transparent',
            border: 'none',
            color: 'var(--color-text)',
            cursor: 'none',
            padding: 0
          }}
          className="mobile-menu-btn"
          whileTap={{ scale: 0.9 }}
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </motion.button>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              style={{
                position: 'absolute',
                top: 'calc(100% + var(--space-2))',
                right: 'var(--space-6)',
                background: 'rgba(10,10,10,0.97)',
                backdropFilter: 'blur(16px)',
                padding: 'var(--space-6)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-4)',
                minWidth: '200px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)'
              }}
              className="mobile-menu"
            >
              {links.map((l, idx) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-text-muted)',
                    fontWeight: 500,
                    textDecoration: 'none',
                    transition: 'color var(--transition)'
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  padding: 'var(--space-3) var(--space-4)',
                  background: 'var(--color-accent)',
                  color: '#000',
                  borderRadius: 'var(--radius-md)',
                  textDecoration: 'none',
                  textAlign: 'center',
                  cursor: 'none',
                  transition: 'all var(--transition)'
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Hire me
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <style>{`
        @media (max-width: 768px) {
          nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn {
            display: none !important;
          }
          .mobile-menu {
            display: none !important;
          }
        }
      `}</style>
    </>
  )
}