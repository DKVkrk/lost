import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handlePost = (e) => {
    e.preventDefault();

    const newItem = {
      id: Date.now(),
      title,
      description,
      postedBy: user?.name
    };

    setItems([newItem, ...items]);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="dashboard-container">
      
      {/* TOP BAR */}
      <div className="top-bar">
        <h2>🔍 Lost & Found</h2>
        <div className="profile-icon" onClick={() => navigate("/profile")}>
          👤
        </div>
      </div>

      {/* POST ITEM */}
      <div className="post-section">
        <h3>📦 Post Lost Item</h3>

        <form onSubmit={handlePost}>
          <input
            placeholder="Item Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Item Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <button type="submit">Post Item</button>
        </form>
      </div>

      {/* ITEMS LIST */}
      <div className="items-section">
        <h3>🔎 Lost Items</h3>

        {items.length === 0 && (
          <p className="empty-text">No items posted yet</p>
        )}

        {items.map((item) => (
          <div key={item.id} className="item-card">
            <h4>{item.title}</h4>
            <p>{item.description}</p>
            <span>Posted by {item.postedBy}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
