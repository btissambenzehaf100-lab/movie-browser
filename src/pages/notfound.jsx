import { useEffect } from "react"
import { Link } from "react-router"

function NotFound() {
  useEffect(() => {
    document.title = "Page not found"
  }, [])

  return (
    <div className="p-4">
      <h1 className="mb-2 text-2xl font-semibold">Page not found</h1>
      <p className="mb-4">This page does not exist.</p>
      <Link to="/" className="text-blue-700 underline">
        Back to Popular
      </Link>
    </div>
  )
}

export default NotFound