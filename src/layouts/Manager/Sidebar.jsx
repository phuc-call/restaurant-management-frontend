import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Store,
  Users,
  BarChart3,
  ChevronDown,
} from "lucide-react";

const Sidebar = () => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const menuGroups = [
    {
      title: "RESTAURANT ADMIN",
      items: [
        {
          key: "dashboard",
          name: "Dashboard",
          icon: <LayoutDashboard size={20} />,
          path: "dashboard",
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
          hasSub: true,
          subs: [
            { label: "Store List", path: "/admin/store" },
            { label: "Menu Items", path: "menu" },
            { label: "Tables", path: "tables" },
            { label: "Booking Tables", path: "bookings" },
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
          hasSub: true,
          subs: [
            { label: "Employees", path: "/admin/employees" },
            { label: "Roles", path: "/admin/roles" },
            { label: "Shifts", path: "/admin/shifts" },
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
          hasSub: true,
          subs: [
            { label: "Daily Report", path: "/admin/reports/daily" },
            { label: "Monthly Report", path: "/admin/reports/monthly" },
            { label: "Revenue", path: "/admin/reports/revenue" },
          ],
        },
      ],
    },
  ];

  return (
    <div
      className="d-flex flex-column flex-shrink-0"
      style={{
        width: "260px",
        height: "100vh",
        position: "sticky",
        top: 0,
        backgroundColor: "#0f172a",
        color: "#e5e7eb",
      }}
    >
      {/* Logo */}
      <div
        className="d-flex align-items-center px-4 py-3 mb-2"
        style={{ height: "70px", borderBottom: "1px solid #1e293b" }}
      >
        <div className="d-flex align-items-center gap-2">
          <div
            className="rounded px-2 py-1 fw-bold"
            style={{ backgroundColor: "#2563eb", color: "#fff" }}
          >
            R
          </div>
          <span className="fs-5 fw-bold" style={{ color: "#e0e7ff" }}>
            Admin Panel
          </span>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-grow-1 overflow-auto px-3">
        {menuGroups.map((group, gIndex) => (
          <div key={gIndex} className="mb-4">
            {/* Group title */}
            <div
              className="px-3 mb-2 fw-semibold"
              style={{
                fontSize: "0.72rem",
                letterSpacing: "0.6px",
                color: "#94a3b8",
              }}
            >
              {group.title}
            </div>

            <ul className="nav flex-column gap-1">
              {group.items.map((item) => (
                <li key={item.key}>
                  {/* Menu cha */}
                  {!item.hasSub ? (
                    <Link
                      to={item.path}
                      className="d-flex align-items-center gap-3 px-3 py-2"
                      style={{
                        borderRadius: "8px",
                        textDecoration: "none",
                        backgroundColor:
                          location.pathname === item.path
                            ? "#2563eb"
                            : "transparent",
                        color:
                          location.pathname === item.path
                            ? "#fff"
                            : "#cbd5f5",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {item.icon}
                      <span className="fw-medium">{item.name}</span>
                    </Link>
                  ) : (
                    <>
                      <div
                        onClick={() => toggleMenu(item.key)}
                        className="d-flex align-items-center justify-content-between px-3 py-2"
                        style={{
                          cursor: "pointer",
                          borderRadius: "8px",
                          color: "#cbd5f5",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.backgroundColor = "#1e293b")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.backgroundColor =
                            "transparent")
                        }
                      >
                        <div className="d-flex align-items-center gap-3">
                          {item.icon}
                          <span className="fw-medium">{item.name}</span>
                        </div>
                        <ChevronDown
                          size={16}
                          style={{
                            transform: openMenus[item.key]
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                            transition: "transform 0.2s",
                          }}
                        />
                      </div>

                      {/* Submenu */}
                      <div
                        style={{
                          maxHeight: openMenus[item.key] ? "300px" : "0",
                          overflow: "hidden",
                          transition: "max-height 0.3s ease",
                        }}
                      >
                        <ul className="nav flex-column ms-4 mt-1">
                          {item.subs.map((sub, index) => (
                            <li key={index}>
                              <Link
                                to={sub.path}
                                className="d-block py-1 px-2"
                                style={{
                                  fontSize: "0.85rem",
                                  color: "#a5b4fc",
                                  borderRadius: "6px",
                                  textDecoration: "none",
                                  backgroundColor:
                                    location.pathname === sub.path
                                      ? "#1e293b"
                                      : "transparent",
                                }}
                                onMouseEnter={(e) =>
                                  (e.currentTarget.style.backgroundColor =
                                    "#1e293b")
                                }
                                onMouseLeave={(e) =>
                                  location.pathname !== sub.path &&
                                  (e.currentTarget.style.backgroundColor =
                                    "transparent")
                                }
                              >
                                {sub.label}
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
    </div>
  );
};

export default Sidebar;
