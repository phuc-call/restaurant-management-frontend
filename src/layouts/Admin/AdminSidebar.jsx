import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MdDashboard,
  MdStore,
  MdPeople,
  MdAttachMoney,
  MdAccessTime,
  MdCalendarToday,
  MdMenuBook,
  MdExpandMore,
} from "react-icons/md";

import "../../assets/css/AdminSidebar.css";

const AdminSidebar = () => {
  const [openMenu, setOpenMenu] = useState({
    store: false,
    hr: false,
    report: false,
  });

  const toggleMenu = (name) => {
    setOpenMenu((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-header">
        <h3 className="sidebar-title">RESTAURANT ADMIN</h3>
      </div>

      <ul className="sidebar-menu">
        {/* Dashboard */}
        <li className="menu-item">
          <Link to="/admin/dashboard">
            <MdDashboard className="menu-icon" />
            Dashboard
          </Link>
        </li>

        {/* STORE MANAGEMENT */}
        <li className="menu-group-title">STORE MANAGEMENT</li>
        <li className="menu-dropdown">
          <button onClick={() => toggleMenu("store")} className="dropdown-btn">
            <MdStore className="menu-icon" />
            Store Management
            <MdExpandMore className={openMenu.store ? "rotate" : ""} />
          </button>

          {openMenu.store && (
            <ul className="dropdown-list">
              <li>
                <Link to="/admin/store-details">Store Information</Link>
              </li>
              <li>
                <Link to="menu">Menu / Products</Link>
              </li>
              <li>
                <Link to="/admin/orders">Orders Management</Link>
              </li>
            </ul>
          )}
        </li>

        {/* HR MANAGEMENT */}
        <li className="menu-group-title">HR MANAGEMENT</li>
        <li className="menu-dropdown">
          <button onClick={() => toggleMenu("hr")} className="dropdown-btn">
            <MdPeople className="menu-icon" />
            Human Resources
            <MdExpandMore className={openMenu.hr ? "rotate" : ""} />
          </button>

          {openMenu.hr && (
            <ul className="dropdown-list">
              <li>
                <Link to="/admin/employees">Employees</Link>
              </li>
              <li>
                <Link to="/admin/timekeeping">Timekeeping</Link>
              </li>
              <li>
                <Link to="/admin/scheduling">Work Scheduling</Link>
              </li>
            </ul>
          )}
        </li>

        {/* REPORT */}
        <li className="menu-group-title">REPORTS</li>
        <li className="menu-dropdown">
          <button onClick={() => toggleMenu("report")} className="dropdown-btn">
            <MdAttachMoney className="menu-icon" />
            Financial Reports
            <MdExpandMore className={openMenu.report ? "rotate" : ""} />
          </button>

          {openMenu.report && (
            <ul className="dropdown-list">
              <li>
                <Link to="/admin/revenue">Revenue Analysis</Link>
              </li>
            </ul>
          )}
        </li>
      </ul>
    </aside>
  );
};

export default AdminSidebar;
