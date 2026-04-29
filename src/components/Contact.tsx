import { useState } from 'react'

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I\'ll get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-content">
          <h2 className="section-title">Contact Me</h2>
          <p className="contact-subtitle">Get in touch with me</p>
          
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <h3>Let's work together</h3>
                <p>
                  I'm always interested in new opportunities and exciting projects. 
                  Whether you're a recruiter looking for talent or a client with a creative vision, 
                  let's discuss how we can collaborate.
                </p>
              </div>
              
              <div className="contact-links">
                <a 
                  href="https://github.com/namitthakral" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  GitHub
                </a>
                <a 
                  href="https://www.linkedin.com/in/namit-thakral-b04335b9/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  LinkedIn
                </a>
              </div>
            </div>
            
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />
              </div>
              
              <button type="submit" className="submit-button">
                Submit
              </button>
            </form>
          </div>
        </div>
        
        <footer className="footer">
          <p>Designed and built by</p>
          <p>&copy;2026 Namit Thakral</p>
        </footer>
      </div>
    </section>
  )
}