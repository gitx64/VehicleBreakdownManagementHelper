import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Map() {
  const [mechanics, setMechanics] = useState([]);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    });
    axios.get('http://localhost:5000/api/mechanic/all').then(res => setMechanics(res.data));
  }, []);

  const book = async (m) => {
    const name = prompt("Your name?");
    const phone = prompt("Your phone?");
    await axios.post('http://localhost:5000/api/booking/create', {
      mechanicId: m._id,
      userName: name,
      userPhone: phone,
      userLocation,
    });
    alert("Booked!");
  };

  return (
    <div className="container-fluid p-4">
  <div className="row">
    <div className="col-12">
      <h2 className="display-6 fw-bold text-dark mb-4">
        <i className="bi bi-tools me-2"></i>
        Nearby Mechanics
      </h2>
      
      <div className="row g-3">
        {mechanics.map((m) => (
          <div key={m._id} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 bg-light">
              <div className="card-body d-flex flex-column">
                <div className="d-flex align-items-center mb-3">
                  <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                       style={{width: '50px', height: '50px'}}>
                    <i className="bi bi-person-gear text-white fs-4"></i>
                  </div>
                  <div>
                    <h5 className="card-title fw-bold mb-1">{m.name}</h5>
                    <small className="text-muted">Professional Mechanic</small>
                  </div>
                </div>
                
                <div className="mb-3 flex-grow-1">
                  <div className="d-flex align-items-center mb-2">
                    <i className="bi bi-telephone text-primary me-2"></i>
                    <span className="text-secondary">{m.phone}</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <i className="bi bi-award text-success me-2"></i>
                    <span className="text-secondary">{m.experience} years experience</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => book(m)} 
                  className="btn btn-primary w-100 fw-bold py-2"
                  style={{borderRadius: '10px'}}
                >
                  <i className="bi bi-calendar-check me-2"></i>
                  Book Assistance
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>
  );
}

export default Map;
