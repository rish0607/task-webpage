import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.token);
      navigate("/dashboard");
    } catch {
      setError("Invalid User ID or Password");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow-sm" style={{ width: "360px" }}>
        <h6 className="text-center fw-bold text-primary mb-3">
          Secure Login
        </h6>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="alert alert-danger py-2 text-center">
              {error}
            </div>
          )}

          <div className="mb-3">
            <label className="form-label fw-semibold">
              User ID / Email
            </label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100 fw-semibold">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <small>
            New user?{" "}
            <span
              className="text-primary fw-semibold"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </small>
        </div>
      </div>
    </div>
  );
};

export default Login;
