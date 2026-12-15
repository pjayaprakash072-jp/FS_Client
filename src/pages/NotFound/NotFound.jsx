import { Link } from "react-router-dom"

const NotFound = () => {
  return (
<section className="section center">
    <div className="section-heading">
        <div>
            <p className="section-eyebrow">ERROR 404</p>
            <div className="not-found">404</div>
            <h1 className="section-title">Page Not Found</h1>
            <p className="section-description">
                The page you requested does not exist or may have been moved.
            </p>
        </div>
    </div>

    <div className="empty-actions">
        <Link to="/" className="primary-btn">
            Go Home
        </Link>
    </div>
</section>
  )
}

export default NotFound