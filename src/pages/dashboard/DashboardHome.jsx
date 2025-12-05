import React, { useEffect, useState } from "react";
import { getProfile } from "../Auth/me";

const DashboardHome = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!user) return <div>Loading...</div>;

  const roles = user.roles.map((r) => r.role_name);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome, {user.userName}</h2>
      <p>Email: {user.email}</p>
      <p>Role: {roles.join(", ")}</p>

      {roles.includes("ADMIN") && (
        <>
          <h3>Admin Dashboard</h3>
        </>
      )}

      {roles.includes("MANAGER") && (
        <>
          <h3>Manager Dashboard</h3>
        </>
      )}

      {roles.includes("STAFF") && (
        <>
          <h3>Staff Dashboard</h3>
        </>
      )}

      {roles.includes("USER") && (
        <>
          <h3>User Dashboard</h3>
        </>
      )}
    </div>
  );
};

export default DashboardHome;
