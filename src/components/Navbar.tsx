import { NavLink, useNavigate } from "react-router-dom";
import "../App.css";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <h1 className="navbar-title" onClick={() => navigate("/")}>
        Blog Management
      </h1>

      <div className="navbar-links">
        <NavLink
          to="/posts"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          Trang chủ
        </NavLink>

        <NavLink
          to="/create"
          className={({ isActive }) =>
            `nav-item ${isActive ? "active" : ""}`
          }
        >
          Viết bài
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
