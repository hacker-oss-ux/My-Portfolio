import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches
    if (isTouchDevice) return

    let mouse = { x: 0, y: 0 }
    let ringPos = { x: 0, y: 0 }
    let raf

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (dot.current) {
        dot.current.style.transform = `translate(${mouse.x - 4}px, ${mouse.y - 4}px)`
      }
    }

    const onEnterLink = () => {
      if (ring.current) ring.current.style.transform = `translate(${ringPos.x - 20}px, ${ringPos.y - 20}px) scale(1.8)`
      if (ring.current) ring.current.style.borderColor = 'var(--color-accent)'
      if (dot.current) dot.current.style.background = 'var(--color-accent)'
    }
    const onLeaveLink = () => {
      if (ring.current) ring.current.style.borderColor = 'rgba(255,255,255,0.4)'
      if (dot.current) dot.current.style.background = '#fff'
    }

    const animate = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.12
      ringPos.y += (mouse.y - ringPos.y) * 0.12
      if (ring.current) {
        ring.current.style.transform = `translate(${ringPos.x - 16}px, ${ringPos.y - 16}px)`
      }
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('a,button,[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', onEnterLink)
      el.addEventListener('mouseleave', onLeaveLink)
    })
    animate()

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dot} style={{
        position: 'fixed', top: 0, left: 0, zIndex: 9999,
        width: 8, height: 8,
        borderRadius: '50%',
        background: '#fff',
        pointerEvents: 'none',
        transition: 'background 0.2s',
        willChange: 'transform',
      }} />
      <div ref={ring} style={{
        position: 'fixed', top: 0, left: 0, zIndex: 9998,
        width: 32, height: 32,
        borderRadius: '50%',
        border: '1.5px solid rgba(255,255,255,0.4)',
        pointerEvents: 'none',
        transition: 'border-color 0.2s, transform 0.08s linear',
        willChange: 'transform',
      }} />
    </>
  )
}