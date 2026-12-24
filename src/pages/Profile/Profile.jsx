import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";
import { formatCurrency } from "../../utils/formatCurrency";
import "./Profile.css";

function Profile() {
  const { user } = useContext(AuthContext);
  const { name, monthlyBudget } = user;
  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Profile</h2>
          <p>Your account details.</p>
        </div>
      </div>

      <div className="card profile-card">
        <span className="profile-avatar">{name.charAt(0)}</span>
        <div>
          <h3>{name}</h3>
          <p>Monthly budget: {formatCurrency(monthlyBudget)}</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
