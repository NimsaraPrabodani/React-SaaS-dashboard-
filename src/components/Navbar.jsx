
import { Search, Bell, User } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <h2>Dashboard Overview</h2>

      <div className="navbar-actions">
        <Search size={20} />
        <Bell size={20} />
        <User size={20} />
      </div>
    </header>
  );
}

export default Navbar;
