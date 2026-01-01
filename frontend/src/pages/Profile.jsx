import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="profile-page">
      <div className="profile-card">

        {/* Avatar */}
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <h2 className="profile-name">{user?.name}</h2>
        <p className="profile-email">{user?.email}</p>

        <div className="profile-info">
          <div className="info-box">
            <span className="label">Role</span>
            <span className="value">User</span>
          </div>

          <div className="info-box">
            <span className="label">Status</span>
            <span className="value active">Active</span>
          </div>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>

      </div>
    </div>
  );
};

export default Profile;
