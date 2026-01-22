import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">Dashboard App</span>
      <button className="btn btn-outline-light" onClick={logout}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
