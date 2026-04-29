import React, { useState } from "react"
import { createPortal } from "react-dom"
import "./tech-universe.css"

interface TechItem {
  name: string
  icon: string
  category: "daily" | "weekly" | "occasional" | "supporting"
}

const TechUniverse: React.FC = () => {
  const [tooltip, setTooltip] = useState<{
    visible: boolean
    content: string
    category: string
    x: number
    y: number
  }>({
    visible: false,
    content: "",
    category: "",
    x: 0,
    y: 0,
  })
  const technologies: TechItem[] = [
    // Daily use - Inner orbit
    {
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      category: "daily",
    },
    {
      name: "TypeScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      category: "daily",
    },
    {
      name: "Next.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      category: "daily",
    },
    {
      name: "HTML5",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      category: "daily",
    },
    {
      name: "CSS3",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      category: "daily",
    },
    {
      name: "Git",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      category: "daily",
    },

    // Weekly use - Middle orbit
    {
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      category: "weekly",
    },
    {
      name: "Tailwind CSS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      category: "weekly",
    },
    {
      name: "React Native",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      category: "weekly",
    },
    {
      name: "Expo",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/expo/expo-original.svg",
      category: "weekly",
    },
    {
      name: "AWS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
      category: "weekly",
    },
    {
      name: "Storybook",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/storybook/storybook-original.svg",
      category: "weekly",
    },

    // Occasional use - Outer orbit
    {
      name: "Flutter",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
      category: "occasional",
    },
    {
      name: "Dart",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg",
      category: "occasional",
    },
    {
      name: "PostgreSQL",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      category: "occasional",
    },
    {
      name: "Supabase",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
      category: "occasional",
    },
    {
      name: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
      category: "occasional",
    },
    {
      name: "VS Code",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
      category: "occasional",
    },

    // Supporting - Asteroid belt
    {
      name: "Webpack",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/webpack/webpack-original.svg",
      category: "supporting",
    },
    {
      name: "Vite",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
      category: "supporting",
    },
    {
      name: "Sentry",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sentry/sentry-original.svg",
      category: "supporting",
    },
  ]

  // Special technologies with custom SVG
  const specialTechs = [
    {
      name: "Cursor",
      category: "daily" as const,
      svg: (
        <svg viewBox="0 0 512 512" className="planet-icon" fill="currentColor">
          <path
            d="m466.383 137.073-206.469-119.2034c-6.63-3.8287-14.811-3.8287-21.441 0l-206.4586 119.2034c-5.5734 3.218-9.0144 9.169-9.0144 15.615v240.375c0 6.436 3.441 12.397 9.0144 15.615l206.4686 119.203c6.63 3.829 14.811 3.829 21.441 0l206.468-119.203c5.574-3.218 9.015-9.17 9.015-15.615v-240.375c0-6.436-3.441-12.397-9.015-15.615zm-12.969 25.25-199.316 345.223c-1.347 2.326-4.904 1.376-4.904-1.319v-226.048c0-4.517-2.414-8.695-6.33-10.963l-195.7577-113.019c-2.3263-1.347-1.3764-4.905 1.3182-4.905h398.6305c5.661 0 9.199 6.136 6.368 11.041h-.009z"
            fill="#ffffff"
          />
        </svg>
      ),
    },
    {
      name: "Claude",
      category: "daily" as const,
      svg: (
        <svg viewBox="0 0 100 100" className="planet-icon" fill="currentColor">
          <path
            d="m19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6c-.3-1-.4-2-.4-3l3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z"
            fill="#D97706"
          />
        </svg>
      ),
    },
    {
      name: "Testing Library",
      category: "daily" as const,
      icon: "https://testing-library.com/img/octopus-128x128.png",
    },
  ]

  // Combine regular and special techs
  const allTechs = [...technologies, ...specialTechs]

  // Group technologies by category
  const dailyTechs = allTechs.filter((tech) => tech.category === "daily")
  const weeklyTechs = allTechs.filter((tech) => tech.category === "weekly")
  const occasionalTechs = allTechs.filter(
    (tech) => tech.category === "occasional",
  )
  const supportingTechs = allTechs.filter(
    (tech) => tech.category === "supporting",
  )

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "daily":
        return "Daily use"
      case "weekly":
        return "Weekly use"
      case "occasional":
        return "Occasional use"
      case "supporting":
        return "Supporting tech"
      default:
        return ""
    }
  }

  const handleMouseEnter = (
    tech: TechItem | (typeof specialTechs)[0],
    event: React.MouseEvent,
  ) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setTooltip({
      visible: true,
      content: tech.name,
      category: getCategoryLabel(tech.category),
      x: rect.left + rect.width / 2,
      y: rect.top - 60, // Increased offset to prevent covering the icon
    })
  }

  const handleMouseLeave = () => {
    setTooltip((prev) => ({ ...prev, visible: false }))
  }

  const renderPlanet = (
    tech: TechItem | (typeof specialTechs)[0],
    index: number,
    total: number,
    orbitRadius: number,
    className: string,
  ) => {
    const angle = (360 / total) * index

    return (
      <div
        key={tech.name}
        className={`orbit-container ${className}`}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          transformOrigin: "center",
        }}
      >
        <div
          className="planet"
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: "60px",
            height: "60px",
            transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${orbitRadius}px) rotate(-${angle}deg)`,
          }}
          onMouseEnter={(e) => handleMouseEnter(tech, e)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="planet-content">
            {"svg" in tech ? (
              tech.svg
            ) : (
              <img
                src={"icon" in tech ? tech.icon : (tech as TechItem).icon}
                alt={tech.name}
                className="planet-icon"
              />
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="tech-stack">
      <div className="container">
        <h2>My Engineering Universe</h2>
        <p className="tech-intro">
          Hover over any tech to see what I use daily, weekly, occasionally, and
          supporting.
        </p>

        <div className="tech-universe">
          {/* Central Sun */}
          <div className="central-sun">
            <div className="sun-core">
              <span className="engineer-title">
                Frontend
                <br />
                Engineer
              </span>
            </div>
            <div className="sun-glow"></div>
          </div>

          {/* Orbit paths */}
          <div className="orbit-path inner-orbit-path"></div>
          <div className="orbit-path middle-orbit-path"></div>
          <div className="orbit-path outer-orbit-path"></div>
          <div className="orbit-path asteroid-orbit-path"></div>

          {/* Daily use technologies - Inner orbit */}
          {dailyTechs.map((tech, index) =>
            renderPlanet(tech, index, dailyTechs.length, 120, "daily-tech"),
          )}

          {/* Weekly use technologies - Middle orbit */}
          {weeklyTechs.map((tech, index) =>
            renderPlanet(tech, index, weeklyTechs.length, 180, "weekly-tech"),
          )}

          {/* Occasional use technologies - Outer orbit */}
          {occasionalTechs.map((tech, index) =>
            renderPlanet(
              tech,
              index,
              occasionalTechs.length,
              240,
              "occasional-tech",
            ),
          )}

          {/* Supporting technologies - Asteroid belt */}
          {supportingTechs.map((tech, index) =>
            renderPlanet(
              tech,
              index,
              supportingTechs.length,
              300,
              "supporting-tech",
            ),
          )}
        </div>

        {/* Portal-based tooltip */}
        {tooltip.visible &&
          createPortal(
            <div
              className="portal-tooltip"
              style={{
                position: "fixed",
                left: tooltip.x,
                top: tooltip.y,
                transform: "translateX(-50%)",
                background: "rgba(0, 0, 0, 0.95)",
                color: "white",
                padding: "0.5rem 0.8rem",
                borderRadius: "8px",
                fontSize: "0.8rem",
                whiteSpace: "nowrap",
                zIndex: 2147483647,
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
                pointerEvents: "none",
              }}
            >
              <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                {tooltip.content}
              </div>
              <div
                style={{ fontSize: "0.7rem", opacity: 0.8, marginTop: "2px" }}
              >
                {tooltip.category}
              </div>
            </div>,
            document.body,
          )}
      </div>
    </section>
  )
}

export default TechUniverse
