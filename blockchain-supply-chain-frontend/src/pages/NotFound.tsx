import { Link } from 'react-router-dom';

const NotFound = () => (
    <div className="not-found">
        <h1 className="not-found-code">404</h1>
        <h2>Page Not Found</h2>
        <p className="not-found-message">The page you are looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-primary">Return to Dashboard</Link>
    </div>
);
export default NotFound;