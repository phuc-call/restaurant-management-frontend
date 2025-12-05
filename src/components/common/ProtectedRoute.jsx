import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../../auth";

const ProtectedRoute = ({ role, children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser().then((data) => {
      setUser(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/login" />;

  const hasRole = user.roleNames?.includes(role);

  if (!hasRole) return <Navigate to="/unauthorized" />;

  return children;
};

export default ProtectedRoute;
