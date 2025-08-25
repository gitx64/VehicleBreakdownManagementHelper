import React from 'react'

function Contact() {
  return (
    <div className="container w-50 my-5">
      <div className="card shadow-lg">
        <div className="card-body">
          <h3 className="card-title text-center mb-4">Contact Us</h3>
          
          <form>
            {/* Name */}
            <div className="form-group mb-3">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Email */}
            <div className="form-group mb-3">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Message */}
            <div className="form-group mb-3">
              <label htmlFor="message">Message</label>
              <textarea
                className="form-control"
                id="message"
                rows="4"
                placeholder="Enter your message"
                required
              ></textarea>
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-success w-100">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
