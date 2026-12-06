
import { useState } from "react";
import {
  Search,
  Plus,
  MoreHorizontal,
  X,
} from "lucide-react";

function Users() {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Smith",
      email: "john@gmail.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: 2,
      name: "Sarah Wilson",
      email: "sarah@gmail.com",
      role: "Editor",
      status: "Active",
    },
    {
      id: 3,
      name: "Michael Brown",
      email: "michael@gmail.com",
      role: "User",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Emma Davis",
      email: "emma@gmail.com",
      role: "Editor",
      status: "Active",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "User",
  });

  // Search users
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  // Handle form inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add new user
  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      role: formData.role,
      status: "Active",
    };

    setUsers([...users, newUser]);

    setFormData({
      name: "",
      email: "",
      role: "User",
    });

    setShowModal(false);
  };

  return (
    <div className="users-page">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Users</h1>
          <p>Manage your application users.</p>
        </div>

        <button
          className="add-user-btn"
          onClick={() => setShowModal(true)}
        >
          <Plus size={18} />
          Add User
        </button>
      </div>

      {/* Users Table */}
      <div className="users-card">

        <div className="users-toolbar">
          <h3>All Users ({filteredUsers.length})</h3>

          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          <table className="users-table">

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>

                  <td>
                    <span
                      className={`status ${user.status.toLowerCase()}`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <button className="action-btn">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

          {filteredUsers.length === 0 && (
            <p className="empty-message">
              No users found.
            </p>
          )}
        </div>
      </div>

      {/* Add User Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="user-modal">

            <div className="modal-header">
              <div>
                <h2>Add New User</h2>
                <p>Enter the details to create a new user.</p>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Role</label>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="User">User</option>
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="submit-btn"
                >
                  Create User
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Users;
