import { useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="sidebar-menu">
        <div className="sidebar-item" onClick={() => navigate("/dashboard")}>
          📈 Dashboard
        </div>
        <div className="sidebar-item" onClick={() => navigate("/board")}>
          📋 Board
        </div>
        <div className="sidebar-item" onClick={() => navigate("/profile")}>
          👤 Profile
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
