import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Profile.css";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="profile">
      <div className="profile-container">
        <h1>👤 Profile</h1>

        <div className="profile-card">
          <div className="profile-avatar">👨‍💼</div>
          <div className="profile-info">
            <div className="info-row">
              <label>Name:</label>
              <span>{user?.name}</span>
            </div>
            <div className="info-row">
              <label>Email:</label>
              <span>{user?.email}</span>
            </div>
            <div className="info-row">
              <label>Role:</label>
              <span className={`role-badge role-${user?.role}`}>
                {user?.role?.toUpperCase()}
              </span>
            </div>
            <div className="info-row">
              <label>Account Status:</label>
              <span className="status-badge active">Active</span>
            </div>
          </div>
        </div>

        <div className="profile-stats">
          <h2>📊 Account Information</h2>
          <p>User ID: {user?.id}</p>
          <p>Member since: {new Date().toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
