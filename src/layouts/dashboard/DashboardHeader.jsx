import React from "react";

const DashboardHeader = ({ userName = "Jhon Anderson" }) => {
  return (
    <div className="dash-header">
      <div>
        <div className="breadcrumb">Dashboard <span className="sep">|</span> Analysis</div>
        <h1 className="dash-title">Welcome back {userName}!</h1>
        <p className="dash-sub">Here is your business overview</p>
      </div>

      <div>
        <button className="btn-settings">Settings</button>
      </div>
    </div>
  );
};

export default DashboardHeader;
