const Sidebar = () => {
  return (
    <aside className="sidebar">
      <ul>
        <li><a href="/dashboard">Dashboard Home</a></li>
        <li><a href="/dashboard/menu">Menu Management</a></li>
        <li><a href="/dashboard/employee">Employee Management</a></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
