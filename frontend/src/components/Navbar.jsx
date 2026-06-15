import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { isDarkMode, toggleDarkMode } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">📊 TaskFlow Pro</h1>
        <div className="navbar-menu">
          <button className="dark-mode-toggle" onClick={toggleDarkMode} title="Toggle Dark Mode">
            {isDarkMode ? "☀️" : "🌙"}
          </button>
          {user ? (
            <>
              <span className="navbar-user">👤 {user.name}</span>
              <button className="navbar-logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : null}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
