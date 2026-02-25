import React, { useState, useEffect } from "react";
import bcrypt from "bcryptjs";
import initialUsers from "./users.json";
import "../styles/formStyles.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    dob: "",
    gender: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ✅ Load initial users only once
  useEffect(() => {
    if (!localStorage.getItem("users")) {
      localStorage.setItem("users", JSON.stringify(initialUsers));
    }
  }, []);

  // ✅ Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Age validation
  const calculateAge = (dob) => {
    const birth = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  // ✅ Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { firstname, lastname, dob, gender, email, password, confirmPassword } = formData;

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (calculateAge(dob) < 18) {
      setError("User must be at least 18 years old");
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    if (storedUsers.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      setError("Email already registered");
      return;
    }

    setError("");

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      firstname,
      lastname,
      dob,
      gender,
      email,
      password: hashedPassword,
      role: "user"   // ✅ include role
    };

    storedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(storedUsers));

    // ✅ Auto-login via AuthContext with full user object
    login(newUser);

    setFormData({
      firstname: "",
      lastname: "",
      dob: "",
      gender: "",
      email: "",
      password: "",
      confirmPassword: ""
    });

    setSuccess("Registration successful!");
    navigate("/login"); // redirect to home/dashboard
  };

  return (
    <div className="container mt-5">
      <div className="custom-card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h3 className="text-center mb-3 text-light">Create Your Account</h3>
        <hr className="border-secondary" />

        <form onSubmit={handleSubmit}>
          {/* FIRST NAME */}
          <div className="mb-3">
            <label htmlFor="firstname">First Name</label>
            <input
              id="firstname"
              className="form-control custom-input"
              name="firstname"
              value={formData.firstname}
              onChange={handleChange}
              required
            />
          </div>

          {/* LAST NAME */}
          <div className="mb-3">
            <label htmlFor="lastname">Last Name</label>
            <input
              id="lastname"
              className="form-control custom-input"
              name="lastname"
              value={formData.lastname}
              onChange={handleChange}
              required
            />
          </div>

          {/* DOB */}
          <div className="mb-3">
            <label htmlFor="dob">Date of Birth</label>
            <input
              id="dob"
              type="date"
              className="form-control custom-input"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
            />
          </div>

          {/* GENDER */}
          <div className="mb-3">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              className="form-select custom-input"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* EMAIL */}
          <div className="mb-3">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="form-control custom-input"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="form-control custom-input"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="mb-3">
            <label htmlFor="confirmPassword">Re-enter Password</label>
            <input
              id="confirmPassword"
              type="password"
              className="form-control custom-input"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {/* ERROR MESSAGE */}
          {error && <p className="text-danger fw-bold">{error}</p>}
          {success && <p className="text-success fw-bold">{success}</p>}

          {/* SUBMIT BUTTON */}
          <button className="btn custom-btn w-100">Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
