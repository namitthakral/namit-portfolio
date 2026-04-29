import "./projects.css"

export const Projects = () => {
  return (
    <section id="projects" className="works">
      <div className="container">
        <h2>My Fleet</h2>
        <div className="works-intro">
          <p>
            Welcome to my engineering fleet - a collection of digital spacecraft
            I have designed and launched across the web. Each vessel represents a
            unique mission, from high-performance web applications to mobile
            exploration crafts. These ships showcase my engineering excellence and frontend
            expertise with the technologies that power modern space-age
            development:
          </p>
        </div>

        <div className="projects-container fleet-grid">
          <div className="project-item spacecraft">
            <h3>PFF Mock Draft Simulator</h3>
            <p>
              Fantasy football mock draft simulator tool that helps users
              practice and dominate their live drafts with real-time
              simulations.
            </p>
            <div className="ship-specs">
              <span className="spec">
                React • TypeScript • Real-time Processing
              </span>
            </div>
            <a
              href="https://www.pff.com/fantasy/draft/mock-draft-simulator"
              target="_blank"
              rel="noopener noreferrer"
              className="launch-button"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17L17 7" />
              </svg>
              View Project
            </a>
          </div>

          <div className="project-item spacecraft">
            <h3>PFF Live Draft Assistant</h3>
            <p>
              Professional fantasy football draft assistant providing real-time
              analytics and recommendations during live fantasy drafts.
            </p>
            <div className="ship-specs">
              <span className="spec">React • Live Analytics • WebSocket</span>
            </div>
            <a
              href="https://www.pff.com/fantasy/draft/live-draft-assistant"
              target="_blank"
              rel="noopener noreferrer"
              className="launch-button"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17L17 7" />
              </svg>
              View Project
            </a>
          </div>

          <div className="project-item spacecraft">
            <h3>PFF Player Props Tool</h3>
            <p>
              NFL betting tool providing data-driven insights, cover
              probabilities, and expert analysis for player prop bets with
              real-time odds.
            </p>
            <div className="ship-specs">
              <span className="spec">
                React • Data Analytics • Real-time Odds
              </span>
            </div>
            <a
              href="https://www.pff.com/betting/player-props"
              target="_blank"
              rel="noopener noreferrer"
              className="launch-button"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17L17 7" />
              </svg>
              View Project
            </a>
          </div>

          <div className="project-item spacecraft">
            <h3>PFF Mobile App</h3>
            <p>
              Cross-platform mobile application for iOS and Android with fantasy
              tools, betting insights, and draft analysis. 4.2★ rating with 357+
              reviews on App Store.
            </p>
            <div className="ship-specs">
              <span className="spec">
                React Native • Cross-Platform • App Store
              </span>
            </div>
            <a
              href="https://apps.apple.com/us/app/pff-betting-fantasy-tools/id1582525285"
              target="_blank"
              rel="noopener noreferrer"
              className="launch-button"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17L17 7" />
              </svg>
              View Project
            </a>
          </div>

          <div className="project-item spacecraft">
            <h3>Cloudflare Image Service</h3>
            <p>
              Serverless image optimization service reducing load times 60-80%
              through edge caching and dynamic resizing. Built with TypeScript
              and Cloudflare Workers.
            </p>
            <div className="ship-specs">
              <span className="spec">
                TypeScript • Cloudflare Workers • Edge Computing
              </span>
            </div>
            <span className="classified-button">🔒 Internal Tool</span>
          </div>

          <div className="project-item spacecraft">
            <h3>Player Headshot Generator</h3>
            <p>
              Automated Node.js service processing 1000+ NFL player images with
              multi-API integration, WebP conversion, and AWS S3 deployment.
              Eliminated manual workflow for content teams.
            </p>
            <div className="ship-specs">
              <span className="spec">Node.js • AWS S3 • WebP • Multi-API</span>
            </div>
            <span className="classified-button">🔒 Internal Tool</span>
          </div>

          <div className="project-item spacecraft">
            <h3>Documentation Platform</h3>
            <p>
              A modern, full-stack documentation platform built with Next.js and
              Supabase. Features markdown editing, search, and user
              authentication.
            </p>
            <div className="ship-specs">
              <span className="spec">Next.js • Supabase • Markdown • Auth</span>
            </div>
            <a
              href="https://github.com/namitthakral/docs-platform"
              target="_blank"
              rel="noopener noreferrer"
              className="launch-button"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17L17 7" />
              </svg>
              View Project
            </a>
          </div>

          <div className="project-item spacecraft">
            <h3>Kram</h3>
            <p>
              A mobile application built with Flutter and Dart, showcasing
              cross-platform mobile development skills.
            </p>
            <div className="ship-specs">
              <span className="spec">Flutter • Dart • Cross-Platform</span>
            </div>
            <a
              href="https://github.com/namitthakral/kram"
              target="_blank"
              rel="noopener noreferrer"
              className="launch-button"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17L17 7" />
              </svg>
              View Project
            </a>
          </div>

          <div className="project-item spacecraft">
            <h3>Next.js AI App</h3>
            <p>
              An AI-powered application built with Next.js, demonstrating
              integration with AI services and modern web development.
            </p>
            <div className="ship-specs">
              <span className="spec">
                Next.js • AI Integration • Neural Networks
              </span>
            </div>
            <a
              href="https://github.com/namitthakral/nextjs-ai-app"
              target="_blank"
              rel="noopener noreferrer"
              className="launch-button"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17L17 7" />
              </svg>
              View Project
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
