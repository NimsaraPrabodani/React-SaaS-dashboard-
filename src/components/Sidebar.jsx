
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
        <NavLink to="/" end>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/users">
          <Users size={20} />
          <span>Users</span>
        </NavLink>

        <NavLink to="/settings">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
