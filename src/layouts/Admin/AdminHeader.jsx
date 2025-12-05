import React from "react";
import "../../assets/css/admin.css";

const AdminHeader = () => {
  return (
    <header className="admin-header">
      <h2 className="admin-logo">Admin Panel</h2>

      <div className="admin-header-actions">
        <input type="text" className="admin-search" placeholder="Search..." />

        <button className="icon-btn">
          <i className="bi bi-bell"></i>
        </button>

        <button className="icon-btn">
          <i className="bi bi-gear"></i>
        </button>

        <div className="admin-user">
          <img
            src="https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff"
            alt="avatar"
          />
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
