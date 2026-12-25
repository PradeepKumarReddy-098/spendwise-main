import { useContext, useState } from "react";
import Alert from "@mui/material/Alert";
import { formatCurrency } from "../../utils/formatCurrency";
import { AuthContext } from "../../context/AuthContext";
import "./Profile.css";

function Profile() {
  const { user, updateProfile } = useContext(AuthContext);
  const [budget, setBudget] = useState(String(user.monthlyBudget));
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (budget === "" || Number(budget) <= 0) {
      setError("Budget must be more than 0");
      return;
    }

    setIsSaving(true);
    try {
      await updateProfile({ monthlyBudget: Number(budget) });
      setMessage("Budget updated!");
    } catch {
      setError("Could not save. Is json-server running?");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Profile</h2>
          <p>Your account details.</p>
        </div>
      </div>

      <div className="card profile-card">
        <span className="profile-avatar">{user.name.charAt(0)}</span>
        <div>
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Monthly budget: {formatCurrency(user.monthlyBudget)}</p>
        </div>
      </div>

      <div className="card profile-budget">
        <h3 className="card-title">Change monthly budget</h3>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="budget">Monthly budget (₹)</label>
            <input
              id="budget"
              type="number"
              className={error ? "input has-error" : "input"}
              value={budget}
              onChange={(event) => setBudget(event.target.value)}
            />
            {error && <p className="error-text">{error}</p>}
          </div>
          <button type="submit" className="btn btn-primary" disabled={isSaving}>
            {isSaving ? "Saving..." : "Save budget"}
          </button>
          <div className="success-container">
            {message && (
              <Alert variant="filled" severity="success">
                This is a filled success Alert.
              </Alert>
            )}
          </div>
          {/* {message && <p className="profile-success">{message}</p>} */}
        </form>
      </div>
    </div>
  );
}

export default Profile;
