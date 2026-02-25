import React, { useState } from "react";
import bcrypt from "bcryptjs";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Navbar from "./Navbar"; // ✅ 1. Import Navbar

export default function Login() {
  const { login } = useAuth();

  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Hardcoded admin accounts
  const adminAccounts = [
    { email: "aman@gmail.com", password: "aman@123", firstname: "Aman", lastname: "Admin" },
    { email: "alpana@gmail.com", password: "alpana@123", firstname: "Alpana", lastname: "Admin" },
    { email: "atharva@gmail.com", password: "atharva@123", firstname: "Atharva", lastname: "Admin" },
    { email: "siddharth@gmail.com", password: "siddharth@123", firstname: "Siddharth", lastname: "Admin" }
  ];

  // ✅ Hardcoded Test User
  const testUser = {
    email: "user@gmail.com",
    password: "user123",
    firstname: "Test",
    lastname: "User"
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!role) {
      setMessage("⚠️ Please select login type");
      setLoading(false);
      return;
    }

    // ✅ ADMIN LOGIN
    if (role === "admin") {
      const admin = adminAccounts.find((a) => a.email.toLowerCase() === email.toLowerCase());

      if (!admin) {
        setMessage("❌ Admin not found");
        setLoading(false);
        return;
      }

      if (password !== admin.password) {
        setMessage("❌ Incorrect admin password");
        setLoading(false);
        return;
      }

      login({
        email: admin.email,
        role: "admin",
        firstname: admin.firstname,
        lastname: admin.lastname
      });
      return;
    }

    // ✅ USER LOGIN
    if (role === "user") {
      
      // 1️⃣ CHECK HARDCODED TEST USER FIRST
      if (email.toLowerCase() === testUser.email && password === testUser.password) {
         login({
            email: testUser.email,
            role: "user",
            firstname: testUser.firstname,
            lastname: testUser.lastname
         });
         return;
      }

      // 2️⃣ CHECK REGISTERED USERS
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const user = storedUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());

      if (!user) {
        setMessage("❌ User not found");
        setLoading(false);
        return;
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        setMessage("❌ Incorrect password");
        setLoading(false);
        return;
      }

      login({
        email: user.email,
        role: "user",
        firstname: user.firstname,
        lastname: user.lastname
      });
      return;
    }
  };

  return (
    <div>
      {/* ✅ 2. Render Navbar at the top */}
      <Navbar />

      <div className="container mt-5">
        <div
          className="card shadow-lg p-4 mx-auto"
          style={{ maxWidth: "450px", background: "#1a1a1a", color: "white" }}
        >
          <h3 className="text-center mb-3">Login</h3>
          <hr className="border-secondary" />

          <form onSubmit={handleLogin}>
            {/* Role Dropdown */}
            <div className="mb-3">
              <label htmlFor="role" className="form-label">Login as</label>
              <select
                id="role"
                className="form-select bg-dark text-light border-secondary"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="">Select role</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {/* Email */}
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                id="email"
                type="email"
                className="form-control bg-dark text-light border-secondary"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                id="password"
                type="password"
                className="form-control bg-dark text-light border-secondary"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
              style={{ transition: "0.3s" }}
              onMouseEnter={(e) => (e.target.style.background = "#5c7cfa")}
              onMouseLeave={(e) => (e.target.style.background = "#4c6ef5")}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            {/* Error / Success Message */}
            {message && (
              <p className="text-center fw-bold mt-3 text-warning">{message}</p>
            )}
          </form>

          {/* Register Link */}
          <div className="text-center mt-3">
            <p>
              Not a user?
              <Link to="/signup" className="ms-1 text-info fw-bold">
                Register here
              </Link>
            </p>
          </div>

          {/* Delete Account Link */}
          <div className="text-center mt-2">
            <p>
              Want to remove your account?
              <Link to="/delete-account" className="ms-1 text-danger fw-bold">
                Delete My Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}