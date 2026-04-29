export const TechStack = () => {
  const technologies = [
    { name: 'React', category: 'Frontend' },
    { name: 'TypeScript', category: 'Language' },
    { name: 'Next.js', category: 'Framework' },
    { name: 'JavaScript', category: 'Language' },
    { name: 'HTML5', category: 'Frontend' },
    { name: 'CSS3', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Git', category: 'Tools' },
    { name: 'Supabase', category: 'Backend' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'Vite', category: 'Tools' },
    { name: 'Tailwind CSS', category: 'Frontend' },
    { name: 'Dart', category: 'Language' },
    { name: 'Flutter', category: 'Mobile' },
    { name: 'VSCode', category: 'Tools' }
  ]

  return (
    <section id="tech-stack" className="tech-section">
      <div className="container">
        <h2 className="section-title">Tech Stack</h2>
        <p className="tech-subtitle">The tools and technologies I use to bring products to life:</p>
        
        <div className="tech-grid">
          {technologies.map((tech, index) => (
            <div key={index} className="tech-item">
              <div className="tech-icon">
                <span>{tech.name.charAt(0)}</span>
              </div>
              <span className="tech-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}