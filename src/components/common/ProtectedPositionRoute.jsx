import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedPositionRoute = ({ position, children }) => {
  const userPosition = localStorage.getItem("position");

  if (userPosition !== position) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedPositionRoute;
