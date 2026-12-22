import { Link, useNavigate } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Sorry, this page does not exist.</p>
      <div className="not-found-actions">
        <button className="btn btn-outline" onClick={() => navigate(-1)}>
          Go back
        </button>
        <Link to="/dashboard" className="btn btn-primary">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
