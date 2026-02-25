import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  // ✅ Initialize user from localStorage
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("loggedInUser")) || null;
    } catch {
      return null;
    }
  });

  // ✅ Sync user state across tabs/windows
  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = localStorage.getItem("loggedInUser");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // ✅ Login → save to localStorage
  function login(userData) {
    try {
      localStorage.setItem("loggedInUser", JSON.stringify(userData));
      setUser(userData);
      if (userData.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Login error:", err);
    }
  }

  // ✅ Logout → remove from localStorage
  function logout() {
    try {
      localStorage.removeItem("loggedInUser");
      setUser(null);
      navigate("/login");
    } catch (err) {
      console.error("Logout error:", err);
    }
  }

  // ✅ Register → save user in localStorage "users" list
  function register(userData) {
    try {
      const users = JSON.parse(localStorage.getItem("users")) || [];
      userData.email = userData.email.toLowerCase(); // normalize email
      users.push(userData);
      localStorage.setItem("users", JSON.stringify(users));
      login({ ...userData, role: "user" }); // enforce role
    } catch (err) {
      console.error("Register error:", err);
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthContext;
