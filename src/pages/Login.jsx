import { useState } from "react";
import axiosApiData from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../store/authSlice";

const Login = () => {
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function implementLogin(e) {
    e.preventDefault();

    async function loginCall() {
      try {
        const response = await axiosApiData.post("/auth/login", {
          username,
          password,
        });
        
        const token = response.data.token;

        localStorage.setItem("token", token);
        dispatch(loginSuccess(token));
        navigate("/dashboard");

      } catch (error) {
        setError("Invalid username or password");
      }
    }

    loginCall();
  }

  return (
    <section className="auth">
      <div className="auth-card">
        <h1 className="auth-title">Login</h1>

        <form className="auth-form" onSubmit={implementLogin}>
          <input
            className="auth-input"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="auth-button" type="submit">
            Login
          </button>
        </form>

        <p className="auth-link">
          Don’t have an account? <a href="/signup">Signup</a>
        </p>

        {error && <p className="auth-error">{error}</p>}
      </div>
    </section>
  );
};

export default Login;
