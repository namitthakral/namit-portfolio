import { useEffect, useState } from 'react'

export const Hero = () => {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-intro">
            <p className="hero-greeting">Hi I'm</p>
            <h1 className="hero-name">NAMIT</h1>
            <p className="hero-role">a Frontend Developer</p>
          </div>
          
          <div className="hero-navigation">
            <a href="#about" className="nav-item">About</a>
            <a href="#projects" className="nav-item">Works</a>
            <a href="#contact" className="nav-item">Contact</a>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <span>Scroll down</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </div>
      
      <div 
        className="hero-background" 
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      />
    </section>
  )
}