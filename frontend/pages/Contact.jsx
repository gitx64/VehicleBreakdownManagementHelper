import React from 'react'
import API from '../src/api/axios.js'

function Contact() {

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    try {
      await API.post('/contact', { name, email, message });
      alert('Message sent successfully!');
    } catch (error) {
      alert('Failed to send message: ', error.message);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh", background: "linear-gradient(135deg, #1E3A8A, #3B82F6)" }}>
      <div className="card shadow-lg border-0 rounded-4" style={{ width: "500px", backgroundColor: "#ffffff" }}>
        <div className="card-body p-5">
          <h3 className="card-title text-center mb-4 fw-bold" style={{ color: "#1E3A8A" }}>
            Contact <span style={{ color: "#FACC15" }}>Us</span>
          </h3>
          <p className="text-center text-muted mb-4">We’d love to hear from you. Send us a message!</p>

          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="form-group mb-3">
              <label htmlFor="name" className="fw-semibold" style={{ color: "#1E3A8A" }}>Full Name</label>
              <input
                type="text"
                className="form-control rounded-3 border-2"
                id="name"
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Email */}
            <div className="form-group mb-3">
              <label htmlFor="email" className="fw-semibold" style={{ color: "#1E3A8A" }}>Email address</label>
              <input
                type="email"
                className="form-control rounded-3 border-2"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Message */}
            <div className="form-group mb-4">
              <label htmlFor="message" className="fw-semibold" style={{ color: "#1E3A8A" }}>Message</label>
              <textarea
                className="form-control rounded-3 border-2"
                id="message"
                rows="4"
                placeholder="Enter your message"
                required
              ></textarea>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn w-100 py-2 fw-bold shadow-sm"
              style={{
                backgroundColor: "#1E3A8A",
                color: "white",
                border: "none",
                transition: "0.3s"
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#2563EB")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#1E3A8A")}
            >
              Send Message ✉️
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
