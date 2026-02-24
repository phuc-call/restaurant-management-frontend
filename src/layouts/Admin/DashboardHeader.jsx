import React, { useEffect, useState } from "react";
import "../../assets/css/admin.css";
import { getMyProfile } from "../../service/authService";

const AdminHeader = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getMyProfile()
      .then(setProfile)
      .catch(() => setProfile(null));
  }, []);

  const avatarChar =
    profile?.userName?.charAt(0)?.toUpperCase() || "U";

  return (
    <header className="admin-header">
     

      <div className="admin-header-actions">
        

        {/* USER INFO */}
        <div className="admin-user">
          {/* Avatar chữ */}
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #198754, #0d6efd)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
            }}
          >
            {avatarChar}
          </div>

          <span>{profile?.userName || "User"}</span>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
