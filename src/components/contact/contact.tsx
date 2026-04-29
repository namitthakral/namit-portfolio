import { useState } from "react"
import emailjs from "@emailjs/browser"
import "./contact.css"

export const Contact = () => {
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
    <section id="contact" className="contact">
      <div className="container">
        <h2>Mission Control</h2>
        <p>
          Ready to launch a project together? Send a transmission to my command
          center and let us explore the possibilities across the digital cosmos.
        </p>

        <form className="contact-form space-terminal" onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="space-label">COMMANDER NAME</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your call sign..."
              value={formData.name}
              onChange={handleInputChange}
              required
              className="space-input"
            />
          </div>

          <div className="input-group">
            <label className="space-label">TRANSMISSION FREQUENCY</label>
            <input
              type="email"
              name="email"
              placeholder="your.signal@galaxy.com"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="space-input"
            />
          </div>

          <div className="input-group">
            <label className="space-label">MISSION BRIEFING</label>
            <textarea
              name="message"
              placeholder="Describe your mission objectives, project requirements, or collaboration ideas..."
              rows={5}
              value={formData.message}
              onChange={handleInputChange}
              required
              className="space-input space-textarea"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="transmission-button"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22,4 12,14.01 9,11.01" />
            </svg>
            {isSubmitting ? "TRANSMITTING..." : "SEND TRANSMISSION"}
          </button>

          {submitStatus === "success" && (
            <div className="form-message success">
              🛸 TRANSMISSION RECEIVED! Your message has been delivered to
              mission control. Expect contact within 48 hours.
            </div>
          )}

          {submitStatus === "error" && (
            <div className="form-message error">
              ⚠️ TRANSMISSION FAILED! Signal interference detected. Please retry
              your transmission or contact via backup channels.
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
