import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); // ⛔ stop page reload

    const data = {
      name,
      email,
      password,
    };

    // 👉 THIS IS THE LINE YOU ASKED ABOUT
    await api.post("/auth/register", data);

    // after successful register → go to login
    navigate("/login");
  };

  return (
    <div className="container mt-5 col-md-4">
      <h3>Register</h3>

      <form onSubmit={submit}>
        <input
          className="form-control mb-2"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-success w-100">Register</button>
      </form>
    </div>
  );
};

export default Register;
