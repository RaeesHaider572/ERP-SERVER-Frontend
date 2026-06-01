import { NavLink } from "react-router-dom";

const Sidebar = ({ open, setOpen }) => {
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-header">
        <h5>My App</h5>
        <button
          className="close-btn"
          onClick={() => setOpen(false)}
          aria-label="Close sidebar"
        >
          ×
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" onClick={() => setOpen(false)}>
          Dashboard 1
        </NavLink>
        <NavLink to="/customers" onClick={() => setOpen(false)}>
          Customers
        </NavLink>
        <NavLink to="/projects" onClick={() => setOpen(false)}>
          Projects
        </NavLink>
        <NavLink to="/receipts" onClick={() => setOpen(false)}>
          Receipts
        </NavLink>
        <NavLink to="/receipts-form" onClick={() => setOpen(false)}>
          Create Receipt
        </NavLink>
        <NavLink to="/installment-plans" onClick={() => setOpen(false)}>
          Installment Plans
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
