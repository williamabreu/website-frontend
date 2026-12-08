import { usePageContext } from "vike-react/usePageContext"
import { FaArrowLeft } from "react-icons/fa"

export default function ErrorPage() {
  const { is404 } = usePageContext()
  const heading = is404 ? "Page not found" : "Something went wrong"
  const message = is404
    ? "The page you’re looking for doesn’t exist."
    : "Please try again later."

  return (
    <main className="landing-page">
      <section className="business-card error-card" aria-labelledby="error-heading">
        <h1 id="error-heading">{heading}</h1>
        <p className="role">{message}</p>
        <a className="social-link" href="/">
          <FaArrowLeft aria-hidden="true" />
          <span>Back to home</span>
        </a>
      </section>
    </main>
  )
}
