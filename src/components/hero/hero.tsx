import "./hero.css"

export const Hero = () => {
  return (
    <section className="hero">
      {/* Floating Geometric Shapes */}
      <div className="floating-shapes">
        <div className="shape shape-1">
          <svg width="60" height="60" viewBox="0 0 60 60">
            <polygon
              points="30,10 50,40 10,40"
              fill="none"
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="2"
            />
          </svg>
        </div>
        <div className="shape shape-2">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r="30"
              fill="none"
              stroke="rgba(168, 85, 247, 0.2)"
              strokeWidth="2"
            />
          </svg>
        </div>
        <div className="shape shape-3">
          <svg width="50" height="50" viewBox="0 0 50 50">
            <rect
              x="10"
              y="10"
              width="30"
              height="30"
              fill="none"
              stroke="rgba(34, 197, 94, 0.25)"
              strokeWidth="2"
              transform="rotate(45 25 25)"
            />
          </svg>
        </div>
        <div className="shape shape-4">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <polygon
              points="20,5 35,30 5,30"
              fill="none"
              stroke="rgba(236, 72, 153, 0.3)"
              strokeWidth="2"
            />
          </svg>
        </div>
        <div className="shape shape-5">
          <svg width="70" height="70" viewBox="0 0 70 70">
            <circle
              cx="35"
              cy="35"
              r="25"
              fill="none"
              stroke="rgba(251, 146, 60, 0.2)"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
          </svg>
        </div>
      </div>

      {/* Orbital Rings */}
      <div className="orbital-rings">
        <div className="orbital-ring ring-1"></div>
        <div className="orbital-ring ring-2"></div>
        <div className="orbital-ring ring-3"></div>
      </div>

      {/* Connection Lines */}
      <div className="connection-lines">
        <svg
          className="connection-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            d="M10,20 Q30,40 50,30 T90,50"
            stroke="rgba(59, 130, 246, 0.1)"
            strokeWidth="0.5"
            fill="none"
            className="connection-path path-1"
          />
          <path
            d="M20,80 Q40,60 60,70 T80,40"
            stroke="rgba(168, 85, 247, 0.1)"
            strokeWidth="0.5"
            fill="none"
            className="connection-path path-2"
          />
        </svg>
      </div>

      {/* Animated particles */}
      <div className="hero-particles">
        <div
          className="particle"
          style={{ left: "10%", animationDelay: "0s" }}
        ></div>
        <div
          className="particle"
          style={{ left: "20%", animationDelay: "2s" }}
        ></div>
        <div
          className="particle"
          style={{ left: "30%", animationDelay: "4s" }}
        ></div>
        <div
          className="particle"
          style={{ left: "40%", animationDelay: "6s" }}
        ></div>
        <div
          className="particle"
          style={{ left: "50%", animationDelay: "8s" }}
        ></div>
        <div
          className="particle"
          style={{ left: "60%", animationDelay: "10s" }}
        ></div>
        <div
          className="particle"
          style={{ left: "70%", animationDelay: "12s" }}
        ></div>
        <div
          className="particle"
          style={{ left: "80%", animationDelay: "14s" }}
        ></div>
        <div
          className="particle"
          style={{ left: "90%", animationDelay: "16s" }}
        ></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <p className="greeting">Hi! I am</p>
          <h1 className="name">NAMIT</h1>
          <p className="title">a Senior Frontend Engineer</p>
        </div>

        <div className="hero-nav">
          <a href="#about">About</a>
          <a href="#projects">My Fleet</a>
          <a href="#contact">Contact</a>
          <a
            href="/Resume_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
            Resume
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/namitthakral"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link github"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/namit-thakral-b04335b9/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link linkedin"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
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
        <span>Launch Explorer</span>
        <div className="rocket-container">
          <svg
            className="rocket-icon"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Orbital Ring */}
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="rgba(59, 130, 246, 0.6)"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 3"
            />
            {/* Central Core */}
            <circle
              cx="12"
              cy="12"
              r="4"
              fill="rgba(59, 130, 246, 0.8)"
              stroke="rgba(147, 197, 253, 0.9)"
              strokeWidth="1"
            />
            {/* Navigation Dots */}
            <circle cx="12" cy="2" r="1.5" fill="rgba(34, 197, 94, 0.8)" />
            <circle cx="22" cy="12" r="1.5" fill="rgba(168, 85, 247, 0.8)" />
            <circle cx="12" cy="22" r="1.5" fill="rgba(239, 68, 68, 0.8)" />
            <circle cx="2" cy="12" r="1.5" fill="rgba(251, 146, 60, 0.8)" />
            {/* Energy Lines */}
            <path
              d="M12 6 L12 10"
              stroke="rgba(147, 197, 253, 0.7)"
              strokeWidth="1"
              className="energy-line"
            />
            <path
              d="M18 12 L14 12"
              stroke="rgba(147, 197, 253, 0.7)"
              strokeWidth="1"
              className="energy-line"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
