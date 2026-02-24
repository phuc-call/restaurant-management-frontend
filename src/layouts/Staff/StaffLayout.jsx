import React from "react";
import { Outlet } from "react-router-dom";
import StaffSidebar from "./StaffSidebar";
import StaffHeader from "./StaffHeader";

const StaffLayout = () => {
  return (
    <div className="d-flex">
      {/* SIDEBAR */}
      <StaffSidebar />

      {/* MAIN */}
      <div className="flex-grow-1 d-flex flex-column" style={{ height: "100vh" }}>
        {/* HEADER */}
        <StaffHeader />

        {/* CONTENT */}
        <div className="flex-grow-1 p-4 bg-light overflow-auto">
            <Outlet context={{ role: "STAFF" }} />
        </div>
      </div>
    </div>
  );
};

export default StaffLayout;
