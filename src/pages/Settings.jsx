import { useState } from "react";
import {
  User,
  Bell,
  Palette,
  Shield,
  Save,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";

function Settings() {
  const { theme, setTheme } = useTheme();

  const [settings, setSettings] = useState({
    name: "Nimsara",
    email: "nimsara@example.com",
    emailNotifications: true,
    securityAlerts: true,
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });

    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <div className="settings-page">

      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account preferences.</p>
        </div>
      </div>

      <form onSubmit={handleSave}>

        <div className="settings-card">
          <div className="settings-section-title">
            <User />
            <div>
              <h3>Profile Information</h3>
              <p>Update your personal details.</p>
            </div>
          </div>

          <div className="settings-form-group">
            <label>Full Name</label>
            <input
              name="name"
              value={settings.name}
              onChange={handleChange}
            />
          </div>

          <div className="settings-form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={settings.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-section-title">
            <Palette />
            <div>
              <h3>Appearance</h3>
              <p>Customize your dashboard appearance.</p>
            </div>
          </div>

          <div className="settings-form-group">
            <label>Theme</label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
            >
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>
          </div>
        </div>

        <div className="settings-card">
          <div className="settings-section-title">
            <Bell />
            <div>
              <h3>Notifications</h3>
              <p>Choose which notifications you receive.</p>
            </div>
          </div>

          <label className="toggle-setting">
            <span>
              <strong>Email Notifications</strong>
              <small>Receive updates through email.</small>
            </span>

            <input
              type="checkbox"
              name="emailNotifications"
              checked={settings.emailNotifications}
              onChange={handleChange}
            />
          </label>

          <label className="toggle-setting">
            <span>
              <strong>Security Alerts</strong>
              <small>Receive important security alerts.</small>
            </span>

            <input
              type="checkbox"
              name="securityAlerts"
              checked={settings.securityAlerts}
              onChange={handleChange}
            />
          </label>
        </div>

        <div className="settings-card">
          <div className="settings-section-title">
            <Shield />
            <div>
              <h3>Security</h3>
              <p>Keep your account secure.</p>
            </div>
          </div>

          <p className="security-info">
            Password management will be connected
            to authentication in a future step.
          </p>
        </div>

        <div className="settings-save">
          {saved && (
            <span className="saved-message">
              Settings saved successfully!
            </span>
          )}

          <button type="submit" className="save-btn">
            <Save size={18} />
            Save Changes
          </button>
        </div>

      </form>
    </div>
  );
}

export default Settings;
