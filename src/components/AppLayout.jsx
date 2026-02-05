import { Outlet, useNavigate, NavLink } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";

const AppLayout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function logoutUser() {
    localStorage.removeItem("token");
    dispatch(logout());
    navigate("/login", { replace: true });
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="sidebar-title">Admin</h2>

        <nav>
          <ul className="sidebar-nav">
            <li>
              <NavLink to="/dashboard" className="nav-link">
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/users" className="nav-link">
                Users
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings" className="nav-link">
                Settings
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <span className="header-title">Dashboard</span>
          <button className="logout-btn" onClick={logoutUser}>
            Logout
          </button>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default AppLayout;
