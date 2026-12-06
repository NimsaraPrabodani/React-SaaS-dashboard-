
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Settings
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>MyDashboard</h2>

      <nav>
        <NavLink to="/">
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/users">
          <Users size={20} />
          Users
        </NavLink>

        <NavLink to="/settings">
          <Settings size={20} />
          Settings
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;

// this created the dashboard navigation sidebar.