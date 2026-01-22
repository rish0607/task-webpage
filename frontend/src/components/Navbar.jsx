import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Navbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState({ name: "", email: "" });

  useEffect(() => {
  api.get("/profile")
    .then((res) => {
      setUser(res.data ?? res); // if api already returns data
    })
    .catch((err) => {
      console.error("Profile fetch failed", err);
    });
    }, []);


  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-light bg-light px-4 shadow-sm position-relative">
      <span className="navbar-brand mb-0 h4">Dashboard</span>

      {/* Profile Icon */}
      <div className="position-relative">
        <i
          className="bi bi-person-circle fs-3"
          style={{ cursor: "pointer" }}
          onClick={() => setOpen(!open)}
        ></i>

        {/* Profile Dropdown Box */}
        {open && (
          <div
            className="card position-absolute end-0 mt-2 shadow"
            style={{ width: "250px", zIndex: 1000 }}
          >
            <div className="card-body">
              <h6 className="mb-1">{user.name}</h6>
              <p className="text-muted small mb-3">{user.email}</p>

              <button
                className="btn btn-outline-danger btn-sm w-100"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
