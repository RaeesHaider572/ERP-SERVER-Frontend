import { useLocation } from "react-router-dom";
import routeTitles from "../utils/routeTitles";

const Topbar = ({ onMenuClick }) => {
  const location = useLocation();

  const pageTitle =
    routeTitles[location.pathname] || "Dashboard";

  return (
    <header className="topbar">
      <button
        className="menu-btn"
        onClick={onMenuClick}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      <h6 className="topbar-title">{pageTitle}</h6>

      <div className="topbar-actions">
        <button className="icon-btn">🔔</button>
        <button className="icon-btn">👤</button>
      </div>
    </header>
  );
};

export default Topbar;
