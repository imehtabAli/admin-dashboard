import { useEffect, useState } from "react";
import axiosApiData from "../api/axios";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await axiosApiData.get("/auth/me");
        setUser(response.data);
      } catch (err) {
        setError("Failed to load user info");
      }
    }

    fetchUser();
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    dispatch(logout());
    navigate("/login", { replace: true });
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (!user) {
    return <p>Loading settings...</p>;
  }

  return (
    <section className="settings">
      <h2 className="settings-title">Settings</h2>

      <div className="settings-card">
        <h3>Profile</h3>
        <p>
          <strong>Username:</strong> {user.username}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </div>

      <div className="settings-card danger">
        <h3>Account</h3>
        <button className="danger-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </section>
  );
};

export default Settings;
