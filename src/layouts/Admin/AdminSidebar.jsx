import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Store,
  Users,
  BarChart3,
  ChevronDown,
  User,
  LogOut
} from "lucide-react";

const AdminSidebar = () => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isActive = (path) => location.pathname === path;

  const menuGroups = [
    {
      title: "RESTAURANT ADMIN",
      items: [
        {
          name: "Dashboard",
          icon: <LayoutDashboard size={20} />,
          path: "/admin/dashboard",
        },
      ],
    },
    {
      title: "STORE MANAGEMENT",
      items: [
        {
          key: "store",
          name: "Store Management",
          icon: <Store size={20} />,
          subs: [
            // { name: "Store Information", path: "/admin/store-details" },
            { name: "Menu / Products", path: "menu" },
            // { name: "Orders Management", path: "/admin/orders" },
            { name: "Tables Management", path: "tables" },
            // { name: "Booking Tables", path: "bookings" },
          ],
        },
      ],
    },
    {
      title: "HR MANAGEMENT",
      items: [
        {
          key: "hr",
          name: "Human Resources",
          icon: <Users size={20} />,
          subs: [
            { name: "Employees", path: "EmployeeList" },
            // { name: "Timekeeping", path: "/admin/timekeeping" },
            { name: "Work Scheduling", path: "shift" },
          ],
        },
      ],
    },
    {
      title: "REPORTS",
      items: [
        {
          key: "reports",
          name: "Financial Reports",
          icon: <BarChart3 size={20} />,
          subs: [{ name: "Revenue Analysis", path: "/admin/revenue" }],
        },
      ],
    },
  ];

  return (
    <aside
      className="d-flex flex-column"
      style={{
        width: 260,
        height: "100vh",
        backgroundColor: "#0f172a",
        color: "#e5e7eb",
        position: "sticky",
        top: 0,
      }}
    >
      {/* LOGO */}
      <div
        className="d-flex align-items-center gap-2 px-4"
        style={{ height: 70, borderBottom: "1px solid #1e293b" }}
      >
        <div
          style={{
            background: "#2563eb",
            color: "#fff",
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: 6,
          }}
        >
          R
        </div>
        <span style={{ fontSize: 18, fontWeight: 700, color: "#e0e7ff" }}>
          Admin Panel
        </span>
      </div>

      {/* ===== MENU (SCROLL) ===== */}
      <div className="flex-grow-1 overflow-auto px-3 py-3">
        {menuGroups.map((group, gi) => (
          <div key={gi} className="mb-4">
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "#94a3b8",
                letterSpacing: 0.6,
                padding: "0 12px",
                marginBottom: 8,
              }}
            >
              {group.title}
            </div>

            <ul className="list-unstyled m-0">
              {group.items.map((item) => (
                <li key={item.name}>
                  {!item.subs ? (
                    <Link
                      to={item.path}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "10px 12px",
                        borderRadius: 8,
                        textDecoration: "none",
                        color: isActive(item.path) ? "#fff" : "#cbd5f5",
                        background: isActive(item.path)
                          ? "#2563eb"
                          : "transparent",
                        fontWeight: 500,
                      }}
                    >
                      {item.icon}
                      {item.name}
                    </Link>
                  ) : (
                    <>
                      <div
                        onClick={() => toggleMenu(item.key)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "10px 12px",
                          borderRadius: 8,
                          cursor: "pointer",
                          color: "#cbd5f5",
                          fontWeight: 500,
                        }}
                      >
                        {item.icon}
                        <span style={{ flexGrow: 1 }}>{item.name}</span>
                        <ChevronDown
                          size={16}
                          style={{
                            transform: openMenus[item.key]
                              ? "rotate(180deg)"
                              : "rotate(0)",
                            transition: "0.2s",
                          }}
                        />
                      </div>

                      <div
                        style={{
                          maxHeight: openMenus[item.key] ? 300 : 0,
                          overflow: "hidden",
                          transition: "max-height 0.3s ease",
                        }}
                      >
                        <ul className="list-unstyled ms-4 mt-1">
                          {item.subs.map((sub) => (
                            <li key={sub.name}>
                              <Link
                                to={sub.path}
                                style={{
                                  display: "block",
                                  padding: "6px 10px",
                                  fontSize: 14,
                                  color: "#a5b4fc",
                                  textDecoration: "none",
                                  borderRadius: 6,
                                }}
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ===== PROFILE / LOGOUT (FIXED BOTTOM) ===== */}
      <div
        className="px-3 py-3"
        style={{ borderTop: "1px solid #1e293b" }}
      >
        <Link
          to="profile"
          className="d-flex align-items-center gap-2 px-3 py-2 rounded text-decoration-none"
          style={{ color: "#e5e7eb" }}
        >
          <User size={18} />
          Hồ sơ cá nhân
        </Link>

        <button
          className="d-flex align-items-center gap-2 px-3 py-2 rounded w-100 text-danger border-0 bg-transparent"
          onClick={() => {
            if (window.confirm("Bạn có chắc muốn đăng xuất?")) {
              localStorage.clear();
              window.location.href = "/login";
            }
          }}
        >
          <LogOut size={18} />
          Đăng xuất
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
