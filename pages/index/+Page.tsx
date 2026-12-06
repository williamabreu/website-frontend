import { useEffect } from "react"
import { FaLinkedin } from "react-icons/fa"
import profileImage from "../../public/favicon.png"

declare global {
  interface Window {
    dataLayer?: unknown[][]
    gtag?: (...args: unknown[]) => void
  }
}

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID

function GoogleAnalytics() {
  useEffect(() => {
    if (!measurementId) return

    window.dataLayer = window.dataLayer ?? []
    window.gtag = window.gtag ?? ((...args: unknown[]) => window.dataLayer?.push(args))
    window.gtag("js", new Date())
    window.gtag("config", measurementId)

    const script = document.createElement("script")
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
    document.head.appendChild(script)
  }, [])

  return null
}

export default function Page() {
  return (
    <main className="landing-page">
      <GoogleAnalytics />
      <section className="business-card" aria-labelledby="profile-name">
        <img className="avatar" src={profileImage} alt="William Abreu logo" />
        <h1 id="profile-name">William Abreu</h1>
        <p className="role">Senior Software Engineer</p>
        <a
          className="social-link"
          href="https://linkedin.com/in/williamabreu96"
          target="_blank"
          rel="noreferrer"
          onClick={() => window.gtag?.("event", "linkedin_click", { link_url: "https://linkedin.com/in/williamabreu96" })}
        >
          <FaLinkedin aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
      </section>
    </main>
  )
}
