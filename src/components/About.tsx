export const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-content">
          <h2 className="section-title">About me</h2>
          
          <div className="about-grid">
            <div className="about-text">
              <p className="about-description">
                Hi, I'm Namit Thakral, a frontend developer with a passion for creating beautiful, 
                functional digital experiences. I specialize in React, TypeScript, and modern web 
                technologies, with experience in full-stack development using Next.js and backend 
                integration.
              </p>
              
              <p className="about-description">
                When I'm not coding, I love exploring new technologies, capturing moments through 
                photography, and experimenting with creative projects that blend technology and art. 
                I'm always eager to learn and take on challenges that push the boundaries of what's possible on the web.
              </p>
              
              <div className="about-links">
                <a 
                  href="https://github.com/namitthakral" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="about-link"
                >
                  <span className="link-icon">📄</span>
                  GitHub Profile
                </a>
                
                <a 
                  href="https://www.linkedin.com/in/namit-thakral-b04335b9/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="about-link"
                >
                  <span className="link-icon">🎵</span>
                  LinkedIn
                </a>
              </div>
            </div>
            
            <div className="about-image">
              <div className="image-placeholder">
                <span>Your Photo Here</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}