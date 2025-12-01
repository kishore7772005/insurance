import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ProductContext } from "../../ContextProvider";
import { FaUserCircle, FaShoppingCart, FaTrash } from "react-icons/fa";
import Logo from "../../assets/CompanyImages/Logo.png";

const Navbar = () => {
  const { cart, removeFromCart, clearCart, currentUser, isLoggedIn, login, logout } = useContext(ProductContext);
  const [showCart, setShowCart] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await login({ email, password });
      setShowLoginModal(false);
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(err?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Plans", path: "/plans" },
    { name: "Claim", path: "/claim" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="navbar navbar-expand-lg sticky-top shadow-sm" style={{ background: "#3973d2" }}>
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand text-white d-flex align-items-center" to="/">
          <img src={Logo} alt="Logo" style={{ width: "40px", marginRight: "10px" }} />
          InsureTech
        </Link>

        {/* Navigation Links */}
        <ul className="navbar-nav mx-auto d-flex flex-row">
          {navLinks.map((link) => (
            <li className="nav-item mx-2" key={link.name}>
              <NavLink
                className="nav-link text-white"
                to={link.path}
                style={({ isActive }) => ({
                  fontWeight: isActive ? "bold" : "normal",
                  textDecoration: isActive ? "underline" : "none",
                })}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Cart + User Section */}
        <div className="d-flex align-items-center position-relative">
          {/* Cart Icon */}
          <div
            className="me-3 position-relative"
            style={{ cursor: "pointer" }}
            onClick={() => setShowCart(!showCart)}
          >
            <FaShoppingCart className="text-white fs-4" />
            {cart.length > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cart.length}
              </span>
            )}
          </div>

          {/* Cart Dropdown */}
          {showCart && (
            <div
              style={{
                width: "300px",
                right: 0,
                position: "absolute",
                top: "40px",
                zIndex: 999,
              }}
              className="bg-white shadow rounded p-3"
            >
              <h6>Cart Items</h6>
              {cart.length === 0 ? (
                <p className="text-muted">No items in cart</p>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={item.id} className="d-flex justify-content-between align-items-center mb-2">
                      <span>{item.title}</span>
                      <div className="d-flex align-items-center gap-2">
                        <span>₹ {item.price}</span>
                        <FaTrash style={{ cursor: "pointer" }} onClick={() => removeFromCart(item.id)} />
                      </div>
                    </div>
                  ))}
                  <button className="btn btn-sm btn-danger w-100 mt-2" onClick={clearCart}>
                    Clear Cart
                  </button>
                </>
              )}
            </div>
          )}

          {/* Auth Section */}
          {isLoggedIn ? (
            <div className="d-flex align-items-center gap-2 ms-3">
              <span className="text-white">Welcome, {currentUser?.username}</span>
              <button
                className="btn btn-sm btn-light ms-2"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="d-flex align-items-center ms-3">
              <button
                className="btn btn-sm btn-light d-flex align-items-center gap-1"
                onClick={() => setShowLoginModal(true)}
              >
                <FaUserCircle /> Login
              </button>
            </div>
          )}
        </div>

        {/* Login Modal */}
        {showLoginModal && (
          <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Login</h5>
                  <button type="button" className="btn-close" onClick={() => setShowLoginModal(false)}></button>
                </div>
                <form onSubmit={handleLoginSubmit}>
                  <div className="modal-body">
                    {error && <div className="alert alert-danger py-2">{error}</div>}
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={() => setShowLoginModal(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                      {submitting ? "Logging in..." : "Login"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
