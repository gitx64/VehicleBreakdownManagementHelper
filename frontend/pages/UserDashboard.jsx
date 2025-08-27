import React, { useEffect, useState } from "react";
import API from "../src/api/axios.js";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const [bookings, setBookings] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id; 
  let navigateTo = useNavigate();

  useEffect(() => {
    if (!userId) {
      alert("User not logged in. Please login again.");
      return;
    }

    (async () => {
      try {
        const res = await API.get(`/booking/user/${userId}`);
        console.log(res.data);
        setBookings(res.data);
      } catch (error) {
        console.error("Failed to fetch booking data from server", error);
      }
    })();
  }, [userId]);
  
  const handleCancelBooking = async (bookingId) => {
    const confirmDeletion = window.confirm("Are you sure you want to cancel this booking?");
    
    if (!confirmDeletion) return;

    try{
      await API.post(`/booking/user/cancel/${bookingId}`, { userId });
      setBookings(bookings.filter((booking) => booking._id !== bookingId));
      
    } catch (error) {
      console.error("Failed to cancel booking", error);
      alert(error.message);
    }
  }

  return (
    <>
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        rel="stylesheet"
      />

      <div className="container-fluid bg-light min-vh-100 py-4">
        <div className="container">
          {/* Header */}
          <div className="bg-primary text-white p-4 rounded shadow-sm mb-4">
            <h1 className="display-6 mb-0">
              <i className="fas fa-user-circle me-2"></i> My Dashboard
            </h1>
            <p className="lead mb-0 mt-2 opacity-75">
              Track your service bookings
            </p>
          </div>

          {/* Bookings Section */}
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white border-bottom py-3 d-flex justify-content-between align-items-center">
              <h4 className="mb-0 text-dark">
                <i className="fas fa-history me-2 text-primary"></i>Your
                Bookings
              </h4>
              <span className="badge bg-primary rounded-pill px-3 py-2">
                {bookings.length}{" "}
                {bookings.length === 1 ? "booking" : "bookings"}
              </span>
            </div>

            <div className="card-body p-3">
              {bookings.length === 0 ? (
                <div className="text-center py-5">
                  <i className="fas fa-calendar-plus fa-4x text-muted mb-3"></i>
                  <h5 className="text-muted">No bookings yet</h5>
                  <p className="text-muted">
                    You haven't made any service requests yet.
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      navigateTo("/findMechanics");
                    }}
                  >
                    <i className="fas fa-plus me-2"></i>Book a Service
                  </button>
                </div>
              ) : (
                <div className="row g-3">
                  {bookings.map((b) => (
                    <div key={b._id} className="col-12">
                      <div className="card border shadow-sm hover-shadow">
                        <div className="card-body p-4 d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="fw-bold text-dark mb-1">
                              <i className="fas fa-tools text-primary me-2"></i>
                              {b.mechanicName}
                            </h6>
                            <p className="mb-1 text-muted">
                              <i className="fas fa-phone text-success me-2"></i>
                              {b.mechanicPhone}
                            </p>
                            {b.status === "confirmed" && b.arrivalTime && (
                              <p className="mb-0 text-success fw-semibold">
                                <i className="fas fa-clock me-2"></i>
                                Arrival: {b.arrivalTime}
                              </p>
                            )}
                          </div>

                          <div className="text-end">
                            {b.status === "pending" && (
                              <span className="badge bg-warning text-dark mb-2">
                                Pending
                              </span>
                            )}
                            {b.status === "pending" && (
                              <button className="btn btn-outline-danger btn-sm" onClick={() => handleCancelBooking(b._id)}>
                                <i className="fas fa-trash me-1"></i>Cancel
                              </button>
                            )}
                            {b.status === "confirmed" && (
                              <span className="badge bg-success mb-2">
                                Confirmed
                              </span>
                            )}
                            {b.status === "completed" && (
                              <span className="badge bg-primary mb-2">
                                Completed
                              </span>
                            )}
                            <div>
                              <button className="btn btn-outline-primary btn-sm me-2">
                                <i className="fas fa-eye me-1"></i>Details
                              </button>
                              {(b.status === "confirmed" ||
                                b.status === "completed") && (
                                <button className="btn btn-outline-success btn-sm">
                                  <i className="fas fa-phone me-1"></i>Call
                                </button>
                              )}
                              
                            </div>
                          </div>
                        </div>
                        {b.status === "pending" && (
                          <div className="card-footer bg-light text-center py-2">
                            <small className="text-muted">
                              <i className="fas fa-info-circle me-1"></i>Waiting
                              for mechanic confirmation
                            </small>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      navigateTo("/findMechanics");
                    }}
                  >
                    <i className="fas fa-plus me-2"></i>Book another Service
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hover-shadow {
          transition: all 0.3s ease;
        }
        .hover-shadow:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1) !important;
        }
      `}</style>
    </>
  );
}

export default UserDashboard;
