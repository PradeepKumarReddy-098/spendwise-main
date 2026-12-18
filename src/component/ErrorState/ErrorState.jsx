import { FiAlertTriangle } from "react-icons/fi";
import "./ErrorState.css";

function ErrorState({ message, onRetry }) {
  return (
    <div className="error-state">
      <FiAlertTriangle className="error-state-icon" />
      <h3>Something went wrong</h3>
      <p>{message}</p>
      <button className="btn btn-primary" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}

export default ErrorState;
