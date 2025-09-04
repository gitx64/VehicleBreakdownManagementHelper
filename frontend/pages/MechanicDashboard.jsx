// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const MechanicDashboard = () => {
//   const [bookings, setBookings] = useState([]);
//   const [mechanicId, setMechanicId] = useState(null);

//   useEffect(() => {
//     const id = localStorage.getItem('mechanicId');
//     if (id) {
//       setMechanicId(id);
//     } else {
//       alert("Mechanic ID not found in localStorage. Please login again.");
//     }
//   }, []);

//   useEffect(() => {
//     if (!mechanicId) return;

//     const fetchBookings = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/booking/mechanic/${mechanicId}`);
//         setBookings(res.data);
//       } catch (error) {
//         console.error("Error fetching bookings:", error);
//       }
//     };

//     fetchBookings();
//   }, [mechanicId]);

//   const handleConfirm = async (bookingId) => {
//     const arrivalTime = prompt("Enter estimated arrival time (e.g., 30 minutes, 2:00 PM)");
//     if (!arrivalTime) return;

//     try {
//       await axios.put(`http://localhost:5000/api/booking/confirm/${bookingId}`, { arrivalTime });

//       const res = await axios.get(`http://localhost:5000/api/booking/mechanic/${mechanicId}`);
//       setBookings(res.data);
//     } catch (error) {
//       console.error("Error confirming booking:", error);
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Mechanic Dashboard - Your Bookings</h2>
//       {bookings.length === 0 ? (
//         <p>No bookings yet.</p>
//       ) : (
//         bookings.map((b) => (
//           <div className="card" key={b._id}>
//             <p><strong>User:</strong> {b.userName}</p>
//             <p><strong>Phone:</strong> {b.userPhone}</p>
//             <p><strong>Status:</strong> {b.status}</p>
//             {b.status === 'confirmed' && (
//               <p><strong>Arrival Time:</strong> {b.arrivalTime}</p>
//             )}
//             {b.status === 'pending' && (
//               <button className="btn" onClick={() => handleConfirm(b._id)}>
//                 Confirm Booking
//               </button>
//             )}
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default MechanicDashboard;

import React, { useEffect, useState } from 'react';
import API from '../src/api/axios.js';

const MechanicDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [mechanicId, setMechanicId] = useState(null);

  useEffect(() => {
    const id = JSON.parse(localStorage.getItem('mechanic'))?._id;
    if (id) {
      setMechanicId(id);
      console.log("Mechanic ID:", id);
    } else {
      alert("Mechanic ID not found in localStorage. Please login again.");
    }
  }, []);

  useEffect(() => {
    if (!mechanicId) return;

    // const fetchBookings = async () => {
    //   try {
    //     const res = await API.get(`/booking/mechanic/${mechanicId}`);
    //     setBookings(res.data);
    //   } catch (error) {
    //     console.error("Error fetching bookings:", error);
    //   }
    // };

    // fetchBookings();
    ;(async () => {
      try {
        const res = await API.get(`/booking/mechanic/${mechanicId}`);
        setBookings(res.data);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    })();
  }, [mechanicId]);

  const handleConfirm = async (bookingId) => {
    const arrivalTime = prompt("Enter estimated arrival time (e.g., 30 minutes, 2:00 PM)");
    if (!arrivalTime) return;

    try {
      await API.put(`/booking/confirm/${bookingId}`, { arrivalTime });

      const res = await API.get(`/booking/mechanic/${mechanicId}`);
      setBookings(res.data);
    } catch (error) {
      console.error("Error confirming booking:", error);
    }
  };
  
  const handleCancelBooking = async (bookingId) => {
    const confirmDeletion = window.confirm("Are you sure you want to cancel this booking?");
    
    if (!confirmDeletion) return;

    try{
      const res1 = await API.post(`/booking/cancel/${bookingId}`, { mechanicId });
      console.log(res1.data);
      const res = await API.get(`/booking/mechanic/${mechanicId}`);
      setBookings(res.data);
      
    } catch (error) {
      console.error("Failed to cancel booking", error);
      alert(error.message);
    }
  }

  const handleComplete = async (bookingId) => {
    try {
      const res = await API.post(`/booking/complete/${bookingId}`, {mechanicId});
      const get = await API.get(`/booking/mechanic/${mechanicId}`);
      setBookings(get.data);

    } catch (error) {
      console.error("Error making the completion", error)
    }
  }

  return (
    <div className="container-fluid bg-light min-vh-100 py-4">
      <div className="container">
        <div className="row mb-4">
          <div className="col-12">
            <div className="bg-primary text-white p-4 rounded shadow-sm">
              <h1 className="display-6 mb-0">
                <i className="fas fa-wrench me-3"></i>
                Mechanic Dashboard
              </h1>
              <p className="lead mb-0 mt-2">Manage your service bookings</p>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-bottom">
                <h4 className="card-title mb-0 text-dark">
                  <i className="fas fa-calendar-check me-2 text-primary"></i>
                  Your Bookings ({bookings.length})
                </h4>
              </div>
              <div className="card-body p-0">
                {bookings.length === 0 ? (
                  <div className="text-center py-5">
                    <div className="mb-3">
                      <i className="fas fa-clipboard-list fa-3x text-muted"></i>
                    </div>
                    <h5 className="text-muted">No bookings yet</h5>
                    <p className="text-muted mb-0">New service requests will appear here</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <div className="row g-0">
                      {bookings.map((b) => (
                        <div className="col-12" key={b._id}>
                          <div className="card border-0 border-bottom rounded-0">
                            <div className="card-body p-4">
                              <div className="row align-items-center">
                                <div className="col-md-8">
                                  <div className="row">
                                    <div className="col-md-6 mb-3 mb-md-0">
                                      <div className="d-flex align-items-center mb-2">
                                        <i className="fas fa-user text-primary me-2"></i>
                                        <span className="text-muted small">Customer</span>
                                      </div>
                                      <h6 className="mb-0 fw-bold">{b.userName}</h6>
                                    </div>
                                    <div className="col-md-6">
                                      <div className="d-flex align-items-center mb-2">
                                        <i className="fas fa-phone text-primary me-2"></i>
                                        <span className="text-muted small">Phone</span>
                                      </div>
                                      <h6 className="mb-0">{b.userPhone}</h6>
                                    </div>
                                  </div>
                                  {b.status === 'confirmed' && (
                                    <div className="row mt-3">
                                      <div className="col-12">
                                        <div className="d-flex align-items-center mb-2">
                                          <i className="fas fa-clock text-success me-2"></i>
                                          <span className="text-muted small">Arrival Time</span>
                                        </div>
                                        <span className="badge bg-success px-3 py-2 fs-6">
                                          {b.arrivalTime}
                                        </span>
                                      </div>
                                    </div>
                                  )}
                                </div>
                                <div className="col-md-4 text-md-end">
                                  <div className="mb-3">
                                    {b.status === 'pending' && (
                                      <span className="badge bg-warning text-dark px-3 py-2 fs-6">
                                        <i className="fas fa-hourglass-half me-1"></i>
                                        Pending
                                      </span>
                                    )}
                                    {b.status === "pending" && (
                                      <button className="btn btn-outline-danger btn-sm" onClick={() => handleCancelBooking(b._id)}>
                                        <i className="fas fa-trash me-1"></i>Cancel
                                      </button>
                                    )}
                                    {b.status === 'confirmed' && (
                                      <span className="badge bg-warning px-3 py-2 fs-6">
                                        <i className="fas fa-check-circle me-1"></i>
                                        Confirmed
                                      </span>
                                    )}
                                    {b.status === 'completed' && (
                                      <span className="badge bg-success px-3 py-2 fs-6">
                                        <i className="fas fa-check-circle me-1"></i>
                                        Completed
                                      </span>
                                    )}
                                  </div>
                                  {b.status === 'pending' && (
                                    <button 
                                      className="btn btn-primary px-4 py-2 fw-semibold"
                                      onClick={() => handleConfirm(b._id)}
                                    >
                                      <i className="fas fa-check me-2"></i>
                                      Confirm Booking
                                    </button>
                                  )}
                                  {b.status === 'confirmed' && (
                                    <button 
                                      className="btn btn-primary px-4 py-2 fw-semibold"
                                      onClick={() => handleComplete(b._id)}
                                    >
                                      <i className="fas fa-check me-2"></i>
                                      Completed task
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MechanicDashboard;