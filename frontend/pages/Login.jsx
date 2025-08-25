import React, { useState } from "react";
import { Wrench, Mail, Lock, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import API from "../src/api/axios";

function MechanicLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigateTo = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });

      if (!response.data) {
        throw new Error("Login failed. Error from server.");
      }

      alert("Login successful");
      setIsLoading(false);

      // Store mechanic info
      
      localStorage.setItem("mechanic", JSON.stringify(response.data));

      // Redirect
      navigateTo('/dashboard');
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Login failed. Please check your credentials.");
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        fontFamily:
          '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Background Pattern */}
      <div
        className="position-absolute w-100 h-100"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          zIndex: 1,
        }}
      ></div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5 col-xl-4">
            <div
              className="card border-0 shadow-lg"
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
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      borderRadius: "20px",
                      boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)",
                    }}
                  >
                    <Wrench size={32} className="text-white" />
                  </div>
                  <h2 className="fw-bold mb-2" style={{ color: "#2d3748" }}>
                    Welcome Back
                  </h2>
                  <p className="text-muted mb-0">
                    Sign in to your mechanic dashboard
                  </p>
                </div>

                {/* Login Form */}
                <div>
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
                        className="form-control border-start-0 ps-0"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{
                          borderColor: "#e2e8f0",
                          borderRadius: "0 12px 12px 0",
                          fontSize: "15px",
                          padding: "12px 16px",
                          boxShadow: "none",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#667eea";
                          e.target.previousElementSibling.style.borderColor =
                            "#667eea";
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
                        className="form-control border-start-0 ps-0"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{
                          borderColor: "#e2e8f0",
                          borderRadius: "0 12px 12px 0",
                          fontSize: "15px",
                          padding: "12px 16px",
                          boxShadow: "none",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#667eea";
                          e.target.previousElementSibling.style.borderColor =
                            "#667eea";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "#e2e8f0";
                          e.target.previousElementSibling.style.borderColor =
                            "#e2e8f0";
                        }}
                      />
                    </div>
                  </div>

                  {/* Remember Me and Forgot Password */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="rememberMe"
                      />
                      <label
                        className="form-check-label text-muted small"
                        htmlFor="rememberMe"
                      >
                        Remember me
                      </label>
                    </div>
                    <a
                      href="#"
                      className="text-decoration-none small fw-medium"
                      style={{ color: "#667eea" }}
                    >
                      Forgot password?
                    </a>
                  </div>

                  {/* Login Button */}
                  <button
                    type="button"
                    onClick={handleLogin}
                    disabled={isLoading || !email || !password}
                    className="btn w-100 fw-medium py-3 d-flex align-items-center justify-content-center"
                    style={{
                      background:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      border: "none",
                      borderRadius: "12px",
                      fontSize: "15px",
                      transition: "all 0.3s ease",
                      boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
                    }}
                    onMouseOver={(e) => {
                      if (!isLoading && email && password) {
                        e.target.style.transform = "translateY(-2px)";
                        e.target.style.boxShadow =
                          "0 8px 25px rgba(102, 126, 234, 0.4)";
                      }
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow =
                        "0 4px 15px rgba(102, 126, 234, 0.3)";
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
                        Signing in...
                      </>
                    ) : (
                      <>
                        <LogIn size={18} className="me-2" />
                        Sign In
                      </>
                    )}
                  </button>
                </div>

                {/* Demo Credentials */}
                <div className="mt-4 p-3 bg-light rounded-3">
                  <p className="mb-1 fw-medium text-muted small">
                    Demo Credentials:
                  </p>
                  <p className="mb-1 small">Email: demo@mechanic.com</p>
                  <p className="mb-0 small">Password: demo123</p>
                </div>

                {/* Footer */}
                <div className="text-center mt-4">
                  <p className="text-muted small mb-0">
                    Don't have an mechanic account?
                    <Link
                      to="/register"
                      className="text-decoration-none fw-medium ms-1"
                      style={{ color: "#667eea" }}
                    >
                      Sign Up here
                    </Link>
                  </p>
                  <p className="text-muted small mb-0">
                    Want to login as a user?
                    <Link
                      to="/user/login"
                      className="text-decoration-none fw-medium ms-1"
                      style={{ color: "#667eea" }}
                    >
                      Login here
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
}

export default MechanicLogin;
