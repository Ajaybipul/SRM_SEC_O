import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaSignInAlt, FaUserPlus, FaShoppingCart, FaSignOutAlt } from "react-icons/fa";
import logo from "../assets/logo.jpg";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser)); // convert string back to object
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="nav_bar">
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container">
          <NavLink className="navbar-brand fw-bold fs-4" to="/">
            <img src={logo} alt="Apsche Logo" height="40" className="me-2" />
            Apsche COLLECTION
          </NavLink>

          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link fw-bold" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-bold" to="/products/1">
                  OneProduct
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-bold" to="/time">
                  Timer
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link fw-bold" to="/products">
                  Products
                </NavLink>
              </li>


               <li className="nav-item">
                <NavLink className="nav-link fw-bold" to="/three">
                  Three
                </NavLink>
              </li>
            </ul>

            <div className="d-flex">
              {user ? (
                <>
                  <span className="me-3 fw-bold">👋 {user.username}</span>
                  <button onClick={handleLogout} className="btn btn-outline-danger">
                    <FaSignOutAlt className="me-1" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className="btn btn-outline-dark me-2">
                    <FaSignInAlt className="me-1" /> Login
                  </NavLink>
                  <NavLink to="/register" className="btn btn-outline-dark me-2">
                    <FaUserPlus className="me-1" /> Register
                  </NavLink>
                </>
              )}
              <NavLink to="/cart" className="btn btn-outline-dark ms-2">
                <FaShoppingCart className="me-1" /> Cart
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
