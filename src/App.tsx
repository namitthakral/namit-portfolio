import { useState } from "react"
import emailjs from "@emailjs/browser"
import "./App.css"

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle")

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      // EmailJS configuration - Replace these with your actual EmailJS credentials
      const emailjsConfig = {
        serviceId: "service_ip7aiys", // Replace with your EmailJS service ID
        templateId: "template_a6dftvp", // Replace with your EmailJS template ID
        userId: "Jpk1L5H9FwOd9DRhS", // Replace with your EmailJS public key
      }

      // Send email using EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: "namitt68@gmail.com", // Your email address
      }

      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        templateParams,
        emailjsConfig.userId,
      )

      setSubmitStatus("success")
      setFormData({ name: "", email: "", message: "" }) // Clear form
    } catch (error) {
      console.error("Form submission error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <div className="app">
      {/* Hero Section - Exactly like Shrey's */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <p className="greeting">Hi I'm</p>
            <h1 className="name">NAMIT</h1>
            <p className="title">a Software Developer</p>
          </div>

          <div className="hero-nav">
            <a href="#about">About</a>
            <a href="#works">Works</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/namitthakral"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link github"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/namit-thakral-b04335b9/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link linkedin"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>

        <div
          className="scroll-down"
          onClick={() => {
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" })
          }}
        >
          <span>Scroll down</span>
        </div>
      </section>

      {/* About Section - Matching Shrey's layout */}
      <section id="about" className="about">
        <div className="container">
          <h2>About me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Hi, I'm Namit Thakral, a software developer with a passion for
                creating beautiful, functional digital experiences. I specialize
                in React, TypeScript, and modern web technologies, with
                experience in full-stack development using Next.js and backend
                integration.
              </p>
              <p>
                When I'm not coding, I love exploring new technologies,
                capturing moments through photography, and experimenting with
                creative projects that blend technology and art. I'm always
                eager to learn and take on challenges that push the boundaries
                of what's possible on the web.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack - Using real tech icons from CDN */}
      <section className="tech-stack">
        <div className="container">
          <h2>Tech Stack</h2>
          <p className="tech-subtitle">
            The tools and technologies I use to bring products to life:
          </p>

          <div className="tech-grid">
            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
                alt="React"
                className="tech-icon"
              />
              <span>React</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
                alt="TypeScript"
                className="tech-icon"
              />
              <span>TypeScript</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg"
                alt="Next.js"
                className="tech-icon"
              />
              <span>Next.js</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
                alt="JavaScript"
                className="tech-icon"
              />
              <span>JavaScript</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
                alt="Tailwind CSS"
                className="tech-icon"
              />
              <span>Tailwind CSS</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
                alt="Node.js"
                className="tech-icon"
              />
              <span>Node.js</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg"
                alt="Supabase"
                className="tech-icon"
              />
              <span>Supabase</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg"
                alt="PostgreSQL"
                className="tech-icon"
              />
              <span>PostgreSQL</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg"
                alt="Vite"
                className="tech-icon"
              />
              <span>Vite</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg"
                alt="Flutter"
                className="tech-icon"
              />
              <span>Flutter</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg"
                alt="Dart"
                className="tech-icon"
              />
              <span>Dart</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg"
                alt="VSCode"
                className="tech-icon"
              />
              <span>VSCode</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"
                alt="Git"
                className="tech-icon"
              />
              <span>Git</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"
                alt="HTML5"
                className="tech-icon"
              />
              <span>HTML5</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"
                alt="CSS3"
                className="tech-icon"
              />
              <span>CSS3</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
                alt="React Native"
                className="tech-icon"
              />
              <span>React Native</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg"
                alt="AWS"
                className="tech-icon"
              />
              <span>AWS</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/storybook/storybook-original.svg"
                alt="Storybook"
                className="tech-icon"
              />
              <span>Storybook</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/webpack/webpack-original.svg"
                alt="Webpack"
                className="tech-icon"
              />
              <span>Webpack</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sentry/sentry-original.svg"
                alt="Sentry"
                className="tech-icon"
              />
              <span>Sentry</span>
            </div>

            <div className="tech-item">
              <svg
                viewBox="0 0 512 512"
                className="tech-icon"
                fill="currentColor"
              >
                <path
                  d="m466.383 137.073-206.469-119.2034c-6.63-3.8287-14.811-3.8287-21.441 0l-206.4586 119.2034c-5.5734 3.218-9.0144 9.169-9.0144 15.615v240.375c0 6.436 3.441 12.397 9.0144 15.615l206.4686 119.203c6.63 3.829 14.811 3.829 21.441 0l206.468-119.203c5.574-3.218 9.015-9.17 9.015-15.615v-240.375c0-6.436-3.441-12.397-9.015-15.615zm-12.969 25.25-199.316 345.223c-1.347 2.326-4.904 1.376-4.904-1.319v-226.048c0-4.517-2.414-8.695-6.33-10.963l-195.7577-113.019c-2.3263-1.347-1.3764-4.905 1.3182-4.905h398.6305c5.661 0 9.199 6.136 6.368 11.041h-.009z"
                  fill="#ffffff"
                />
              </svg>
              <span>Cursor</span>
            </div>

            <div className="tech-item">
              <img
                src="https://raw.githubusercontent.com/testing-library/testing-library-docs/main/static/img/octopus-128x128.png"
                alt="React Testing Library"
                className="tech-icon"
              />
              <span>React Testing Library</span>
            </div>

            <div className="tech-item">
              <svg
                viewBox="0 0 100 100"
                className="tech-icon"
                fill="currentColor"
              >
                <path
                  d="m19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6c-.3-1-.4-2-.4-3l3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z"
                  fill="#D97706"
                />
              </svg>
              <span>Claude</span>
            </div>

            <div className="tech-item">
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/expo/expo-original.svg"
                alt="Expo"
                className="tech-icon"
              />
              <span>Expo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Works Section - Matching Shrey's project layout */}
      <section id="works" className="works">
        <div className="container">
          <h2>Works</h2>
          <div className="works-intro">
            <p>
              I'm a frontend developer with a strong focus on React and modern
              web technologies. My professional background includes building
              scalable applications and creative solutions. When I'm not
              building for work, I love the creative challenge of bringing fun,
              new projects to life on the web. Some of them are:
            </p>
          </div>

          <div className="projects-container">
            <div className="project-item">
              <h3>PFF Mock Draft Simulator</h3>
              <p>
                Fantasy football mock draft simulator tool that helps users
                practice and dominate their live drafts with real-time
                simulations.
              </p>
              <a
                href="https://www.pff.com/fantasy/draft/mock-draft-simulator"
                target="_blank"
                rel="noopener noreferrer"
              >
                View
              </a>
            </div>

            <div className="project-item">
              <h3>PFF Live Draft Assistant</h3>
              <p>
                Professional fantasy football draft assistant providing
                real-time analytics and recommendations during live fantasy
                drafts.
              </p>
              <a
                href="https://www.pff.com/fantasy/draft/live-draft-assistant"
                target="_blank"
                rel="noopener noreferrer"
              >
                View
              </a>
            </div>

            <div className="project-item">
              <h3>PFF Player Props Tool</h3>
              <p>
                NFL betting tool providing data-driven insights, cover
                probabilities, and expert analysis for player prop bets with
                real-time odds.
              </p>
              <a
                href="https://www.pff.com/betting/player-props"
                target="_blank"
                rel="noopener noreferrer"
              >
                View
              </a>
            </div>

            <div className="project-item">
              <h3>PFF Mobile App</h3>
              <p>
                Cross-platform mobile application for iOS and Android with
                fantasy tools, betting insights, and draft analysis. 4.2★ rating
                with 357+ reviews on App Store.
              </p>
              <a
                href="https://apps.apple.com/us/app/pff-betting-fantasy-tools/id1582525285"
                target="_blank"
                rel="noopener noreferrer"
              >
                View
              </a>
            </div>

            <div className="project-item">
              <h3>Cloudflare Image Service</h3>
              <p>
                Serverless image optimization service reducing load times 60-80%
                through edge caching and dynamic resizing. Built with TypeScript
                and Cloudflare Workers.
              </p>
              <span className="project-link-disabled">Internal Tool</span>
            </div>

            <div className="project-item">
              <h3>Player Headshot Generator</h3>
              <p>
                Automated Node.js service processing 1000+ NFL player images
                with multi-API integration, WebP conversion, and AWS S3
                deployment. Eliminated manual workflow for content teams.
              </p>
              <span className="project-link-disabled">Internal Tool</span>
            </div>

            <div className="project-item">
              <h3>Documentation Platform</h3>
              <p>
                A modern, full-stack documentation platform built with Next.js
                and Supabase. Features markdown editing, search, and user
                authentication.
              </p>
              <a
                href="https://github.com/namitthakral/docs-platform"
                target="_blank"
                rel="noopener noreferrer"
              >
                View
              </a>
            </div>

            <div className="project-item">
              <h3>Kram</h3>
              <p>
                A mobile application built with Flutter and Dart, showcasing
                cross-platform mobile development skills.
              </p>
              <a
                href="https://github.com/namitthakral/kram"
                target="_blank"
                rel="noopener noreferrer"
              >
                View
              </a>
            </div>

            <div className="project-item">
              <h3>Next.js AI App</h3>
              <p>
                An AI-powered application built with Next.js, demonstrating
                integration with AI services and modern web development.
              </p>
              <a
                href="https://github.com/namitthakral/nextjs-ai-app"
                target="_blank"
                rel="noopener noreferrer"
              >
                View
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Matching Shrey's form */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Contact Me</h2>
          <p>Get in touch with me</p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
            <textarea
              name="message"
              placeholder="Message"
              rows={5}
              value={formData.message}
              onChange={handleInputChange}
              required
            ></textarea>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Submit"}
            </button>

            {submitStatus === "success" && (
              <div className="form-message success">
                ✅ Thank you! Your message has been sent successfully.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="form-message error">
                ❌ Sorry, there was an error sending your message. Please try
                again.
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  )
}

export default App
