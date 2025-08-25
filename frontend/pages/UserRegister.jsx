import React, { useState } from "react";
import { UserPlus, Mail, Lock, Phone, User } from "lucide-react";
import { Link } from "react-router-dom";
import API from "../src/api/axios.js";
import { useNavigate } from "react-router-dom";

const UserRegister = () => {
  let navigateTo = useNavigate("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await API.post("/user/register", form);
      alert(res.data.message || "User registered successfully!");
      setForm({ name: "", email: "", phone: "", password: "" });
    } catch (error) {
      console.error(
        "Registration failed:",
        error.response?.data || error.message,
      );
      alert(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      setIsLoading(false);
      navigateTo("/user/login");
    }
  };

  const isFormValid = form.name && form.email && form.phone && form.password;

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        fontFamily:
          '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Background Pattern */}
      <div
        className="position-absolute w-100 h-100"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M30 30m-20 0a20,20 0 1,1 40,0a20,20 0 1,1 -40,0'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          zIndex: 1,
        }}
      ></div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5 col-xl-4">
            <div
              className="card border-0 shadow-lg my-5"
              style={{
                borderRadius: "20px",
                backdropFilter: "blur(10px)",
                background: "rgba(255, 255, 255, 0.95)",
                zIndex: 2,
                position: "relative",
              }}
            >
              <div className="card-body p-5">
                {/* Logo and Header */}
                <div className="text-center mb-4">
                  <div
                    className="d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "80px",
                      height: "80px",
                      background:
                        "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                      borderRadius: "20px",
                      boxShadow: "0 10px 25px rgba(79, 172, 254, 0.3)",
                    }}
                  >
                    <UserPlus size={32} className="text-white" />
                  </div>
                  <h2 className="fw-bold mb-2" style={{ color: "#2d3748" }}>
                    Create Account
                  </h2>
                  <p className="text-muted mb-0">
                    Join us to find mechanics near you
                  </p>
                </div>

                {/* Registration Form */}
                <div>
                  {/* Name Field */}
                  <div className="mb-3">
                    <label className="form-label fw-medium text-muted small">
                      Full Name
                    </label>
                    <div className="input-group">
                      <span
                        className="input-group-text bg-light border-end-0"
                        style={{
                          borderColor: "#e2e8f0",
                          borderRadius: "12px 0 0 12px",
                        }}
                      >
                        <User size={18} className="text-muted" />
                      </span>
                      <input
                        type="text"
                        name="name"
                        className="form-control border-start-0 ps-0"
                        placeholder="Enter your full name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        style={{
                          borderColor: "#e2e8f0",
                          borderRadius: "0 12px 12px 0",
                          fontSize: "15px",
                          padding: "12px 16px",
                          boxShadow: "none",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#4facfe";
                          e.target.previousElementSibling.style.borderColor =
                            "#4facfe";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "#e2e8f0";
                          e.target.previousElementSibling.style.borderColor =
                            "#e2e8f0";
                        }}
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="mb-3">
                    <label className="form-label fw-medium text-muted small">
                      Email Address
                    </label>
                    <div className="input-group">
                      <span
                        className="input-group-text bg-light border-end-0"
                        style={{
                          borderColor: "#e2e8f0",
                          borderRadius: "12px 0 0 12px",
                        }}
                      >
                        <Mail size={18} className="text-muted" />
                      </span>
                      <input
                        type="email"
                        name="email"
                        className="form-control border-start-0 ps-0"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        style={{
                          borderColor: "#e2e8f0",
                          borderRadius: "0 12px 12px 0",
                          fontSize: "15px",
                          padding: "12px 16px",
                          boxShadow: "none",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#4facfe";
                          e.target.previousElementSibling.style.borderColor =
                            "#4facfe";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "#e2e8f0";
                          e.target.previousElementSibling.style.borderColor =
                            "#e2e8f0";
                        }}
                      />
                    </div>
                  </div>

                  {/* Phone Field */}
                  <div className="mb-3">
                    <label className="form-label fw-medium text-muted small">
                      Phone Number
                    </label>
                    <div className="input-group">
                      <span
                        className="input-group-text bg-light border-end-0"
                        style={{
                          borderColor: "#e2e8f0",
                          borderRadius: "12px 0 0 12px",
                        }}
                      >
                        <Phone size={18} className="text-muted" />
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        className="form-control border-start-0 ps-0"
                        placeholder="Enter your phone number"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        style={{
                          borderColor: "#e2e8f0",
                          borderRadius: "0 12px 12px 0",
                          fontSize: "15px",
                          padding: "12px 16px",
                          boxShadow: "none",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#4facfe";
                          e.target.previousElementSibling.style.borderColor =
                            "#4facfe";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "#e2e8f0";
                          e.target.previousElementSibling.style.borderColor =
                            "#e2e8f0";
                        }}
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="mb-4">
                    <label className="form-label fw-medium text-muted small">
                      Password
                    </label>
                    <div className="input-group">
                      <span
                        className="input-group-text bg-light border-end-0"
                        style={{
                          borderColor: "#e2e8f0",
                          borderRadius: "12px 0 0 12px",
                        }}
                      >
                        <Lock size={18} className="text-muted" />
                      </span>
                      <input
                        type="password"
                        name="password"
                        className="form-control border-start-0 ps-0"
                        placeholder="Create a password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        style={{
                          borderColor: "#e2e8f0",
                          borderRadius: "0 12px 12px 0",
                          fontSize: "15px",
                          padding: "12px 16px",
                          boxShadow: "none",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#4facfe";
                          e.target.previousElementSibling.style.borderColor =
                            "#4facfe";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "#e2e8f0";
                          e.target.previousElementSibling.style.borderColor =
                            "#e2e8f0";
                        }}
                      />
                    </div>
                  </div>

                  {/* Terms and Conditions */}
                  <div className="mb-4">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="agreeTerms"
                        required
                      />
                      <label
                        className="form-check-label text-muted small"
                        htmlFor="agreeTerms"
                      >
                        I agree to the{" "}
                        <a
                          href="#"
                          className="text-decoration-none fw-medium"
                          style={{ color: "#4facfe" }}
                        >
                          Terms of Service
                        </a>{" "}
                        and{" "}
                        <a
                          href="#"
                          className="text-decoration-none fw-medium"
                          style={{ color: "#4facfe" }}
                        >
                          Privacy Policy
                        </a>
                      </label>
                    </div>
                  </div>

                  {/* Register Button */}
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isLoading || !isFormValid}
                    className="btn w-100 fw-medium py-3 d-flex align-items-center justify-content-center"
                    style={{
                      background:
                        "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                      border: "none",
                      borderRadius: "12px",
                      fontSize: "15px",
                      transition: "all 0.3s ease",
                      boxShadow: "0 4px 15px rgba(79, 172, 254, 0.3)",
                    }}
                    onMouseOver={(e) => {
                      if (!isLoading && isFormValid) {
                        e.target.style.transform = "translateY(-2px)";
                        e.target.style.boxShadow =
                          "0 8px 25px rgba(79, 172, 254, 0.4)";
                      }
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow =
                        "0 4px 15px rgba(79, 172, 254, 0.3)";
                    }}
                  >
                    {isLoading ? (
                      <>
                        <div
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        >
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <UserPlus size={18} className="me-2" />
                        Create Account
                      </>
                    )}
                  </button>
                </div>

                {/* Footer */}
                <div className="text-center mt-4">
                  <p className="text-muted small mb-0">
                    Already have an account?
                    <Link
                      to="/user/login"
                      className="text-decoration-none fw-medium ms-1"
                      style={{ color: "#00f2fe" }}
                    >
                      Sign In
                    </Link>
                  </p>
                </div>
                <div className="text-center mt-4">
                  <p className="text-muted small mb-0">
                    Want to register as a mechanic?
                    <Link
                      to="/register"
                      className="text-decoration-none fw-medium ms-1"
                      style={{ color: "#00f2fe" }}
                    >
                      Register here
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bootstrap CSS */}
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
        rel="stylesheet"
      />
    </div>
  );
};

export default UserRegister;
