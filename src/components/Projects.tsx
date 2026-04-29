import { useState } from 'react'

interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  githubUrl: string
  liveUrl?: string
}

export const Projects = () => {
  const [currentProject, setCurrentProject] = useState(0)

  const projects: Project[] = [
    {
      id: 1,
      title: 'Documentation Platform',
      description: 'A modern, full-stack documentation platform built with Next.js and Supabase. Features include markdown editing, full-text search, hierarchical organization, and user authentication.',
      technologies: ['Next.js 15', 'TypeScript', 'Supabase', 'TanStack Query', 'Tailwind CSS'],
      githubUrl: 'https://github.com/namitthakral/docs-platform',
      liveUrl: 'https://docs-platform-dun.vercel.app/'
    },
    {
      id: 2,
      title: 'Kram',
      description: 'A mobile application built with Flutter and Dart, showcasing cross-platform mobile development skills and modern app architecture.',
      technologies: ['Flutter', 'Dart', 'Mobile Development'],
      githubUrl: 'https://github.com/namitthakral/kram'
    },
    {
      id: 3,
      title: 'Next.js AI App',
      description: 'An AI-powered application built with Next.js, demonstrating integration with AI services and modern web development practices.',
      technologies: ['Next.js', 'TypeScript', 'AI Integration', 'Modern Web'],
      githubUrl: 'https://github.com/namitthakral/nextjs-ai-app'
    }
  ]

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const currentProj = projects[currentProject]

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Works</h2>
        <p className="projects-subtitle">
          I'm a frontend developer with a strong focus on React and modern web technologies. 
          My professional background includes building scalable applications and creative solutions. 
          Some of my projects:
        </p>
        
        <div className="project-showcase">
          <div className="project-navigation">
            <button onClick={prevProject} className="nav-button prev">
              ←
            </button>
            <button onClick={nextProject} className="nav-button next">
              →
            </button>
          </div>
          
          <div className="project-card">
            <div className="project-content">
              <h3 className="project-title">{currentProj.title}</h3>
              <p className="project-description">{currentProj.description}</p>
              
              <div className="project-technologies">
                {currentProj.technologies.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
              
              <div className="project-links">
                <a 
                  href={currentProj.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Code
                </a>
                {currentProj.liveUrl && (
                  <a 
                    href={currentProj.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="project-link live"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
            
            <div className="project-image">
              <div className="image-placeholder">
                <span>Project Screenshot</span>
              </div>
            </div>
          </div>
          
          <div className="project-indicators">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentProject ? 'active' : ''}`}
                onClick={() => setCurrentProject(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}