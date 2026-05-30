import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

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

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission - you can integrate with a service here
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" ref={ref} style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: 'var(--space-20) var(--space-6)',
      borderTop: '1px solid var(--color-border)',
      position: 'relative'
    }}>
      {/* Gradient background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(600px at 50% 50%, rgba(200, 255, 0, 0.08), transparent)',
        pointerEvents: 'none'
      }} />

      <motion.div
        className="container-wide"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ position: 'relative', zIndex: 1 }}
      >
        <motion.h2 variants={itemVariants} style={{
          fontSize: 'var(--text-3xl)',
          fontWeight: 700,
          marginBottom: 'var(--space-8)',
          color: 'var(--color-text)',
          textAlign: 'center'
        }}>
          Let's Work Together
        </motion.h2>

        <motion.p variants={itemVariants} style={{
          fontSize: 'var(--text-lg)',
          color: 'var(--color-text-muted)',
          textAlign: 'center',
          maxWidth: '600px',
          margin: '0 auto var(--space-16)',
          lineHeight: 1.6
        }}>
          Have a project in mind or just want to say hello? Feel free to reach out. I'm always interested in hearing about new opportunities and collaborations.
        </motion.p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'var(--space-8)',
          marginBottom: 'var(--space-16)'
        }}>
          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
              {[
                { icon: FiMail, label: 'Email', value: 'hello@ajaygirish.dev', href: 'mailto:hello@ajaygirish.dev' },
                { icon: FiPhone, label: 'Phone', value: '+91 (000) 000-0000', href: 'tel:+91' },
                { icon: FiMapPin, label: 'Location', value: 'Kerala, India', href: null }
              ].map((contact, idx) => {
                const Icon = contact.icon
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ x: 4 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-4)',
                      cursor: 'default'
                    }}
                  >
                    <div style={{
                      width: 48,
                      height: 48,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'linear-gradient(135deg, rgba(200, 255, 0, 0.08), rgba(200, 255, 0, 0.02))',
                      border: '1px solid rgba(200, 255, 0, 0.2)',
                      borderRadius: 'var(--radius-md)',
                      color: 'var(--color-accent)'
                    }}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <p style={{
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-text-muted)',
                        fontWeight: 500,
                        margin: 0,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}>
                        {contact.label}
                      </p>
                      {contact.href ? (
                        <a href={contact.href} style={{
                          fontSize: 'var(--text-base)',
                          color: 'var(--color-text)',
                          fontWeight: 600,
                          textDecoration: 'none',
                          transition: 'color var(--transition)'
                        }}
                          onMouseEnter={e => e.target.style.color = 'var(--color-accent)'}
                          onMouseLeave={e => e.target.style.color = 'var(--color-text)'}
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <p style={{
                          fontSize: 'var(--text-base)',
                          color: 'var(--color-text)',
                          fontWeight: 600,
                          margin: 0
                        }}>
                          {contact.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            style={{
              padding: 'var(--space-8)',
              background: 'linear-gradient(135deg, rgba(200, 255, 0, 0.03), rgba(200, 255, 0, 0.01))',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-6)'
            }}
          >
            <div>
              <label style={{
                display: 'block',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                color: 'var(--color-text)',
                marginBottom: 'var(--space-3)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: 'var(--space-4)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-base)',
                  transition: 'all var(--transition)',
                  fontFamily: 'inherit'
                }}
                onFocus={e => {
                  e.target.style.borderColor = 'var(--color-accent)'
                  e.target.style.background = 'rgba(200, 255, 0, 0.02)'
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'var(--color-border)'
                  e.target.style.background = 'rgba(255, 255, 255, 0.02)'
                }}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                color: 'var(--color-text)',
                marginBottom: 'var(--space-3)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: 'var(--space-4)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-base)',
                  transition: 'all var(--transition)',
                  fontFamily: 'inherit'
                }}
                onFocus={e => {
                  e.target.style.borderColor = 'var(--color-accent)'
                  e.target.style.background = 'rgba(200, 255, 0, 0.02)'
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'var(--color-border)'
                  e.target.style.background = 'rgba(255, 255, 255, 0.02)'
                }}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                color: 'var(--color-text)',
                marginBottom: 'var(--space-3)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                style={{
                  width: '100%',
                  padding: 'var(--space-4)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-base)',
                  transition: 'all var(--transition)',
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
                onFocus={e => {
                  e.target.style.borderColor = 'var(--color-accent)'
                  e.target.style.background = 'rgba(200, 255, 0, 0.02)'
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'var(--color-border)'
                  e.target.style.background = 'rgba(255, 255, 255, 0.02)'
                }}
              />
            </div>

            <motion.button
              whileHover={!submitted ? { scale: 1.02 } : {}}
              whileTap={!submitted ? { scale: 0.98 } : {}}
              type="submit"
              disabled={submitted}
              style={{
                padding: 'var(--space-4) var(--space-8)',
                background: submitted ? 'var(--color-accent)' : 'var(--color-accent)',
                color: '#000',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                fontSize: 'var(--text-base)',
                cursor: 'none',
                transition: 'all var(--transition)',
                opacity: submitted ? 1 : 1
              }}
              onMouseEnter={e => !submitted && (e.currentTarget.style.background = '#b3e600')}
              onMouseLeave={e => !submitted && (e.currentTarget.style.background = 'var(--color-accent)')}
            >
              {submitted ? '✓ Message Sent!' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </motion.div>
    </section>
  )
}

