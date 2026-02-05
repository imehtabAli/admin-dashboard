import { useState } from "react";
import axiosApiData from "../api/axios";
import { useNavigate } from "react-router-dom"; 

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSignup(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await axiosApiData.post("/users/add", form);
      navigate("/login");
    } catch (err) {
      setError("Signup failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>

        <form className="auth-form" onSubmit={handleSignup}>
          <input
            className="auth-input"
            name="firstName"
            placeholder="First name"
            onChange={handleChange}
          />

          <input
            className="auth-input"
            name="lastName"
            placeholder="Last name"
            onChange={handleChange}
          />

          <input
            className="auth-input"
            name="username"
            placeholder="Username"
            onChange={handleChange}
          />

          <input
            className="auth-input"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            className="auth-input"
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button className="auth-button" type="submit" disabled={loading}>
            {loading ? "Creating..." : "Signup"}
          </button>
        </form>

        <p className="auth-link">
          Already have an account? <a href="/login">Login</a>
        </p>

        {error && <p className="auth-error">{error}</p>}
      </div>
    </section>
  );
};

export default Signup;
