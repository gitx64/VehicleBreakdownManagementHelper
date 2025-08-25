// TODO 1. implement search functionality in map
//  TODO  2. add validation for form fields
// TODO  3. redirection to login page after successful registration
// TODO 4. add loading state while submitting form
// TODO 5. handle errors gracefully and display user-friendly messages


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { useNavigate } from 'react-router-dom';

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const Register = () => {
  
  let navigateTo = useNavigate();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    experience: '',
    email: '',
    password: '',
    location: {
      lat: 20.5937,
      lng: 78.9629,
    },
  });

  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '2rem 0',
  };

  const cardStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    border: 'none',
    borderRadius: '20px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
  };

  const mapContainerStyle = {
    height: '300px',
    borderRadius: '15px',
    overflow: 'hidden',
    border: '3px solid #e9ecef',
  };

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setForm((prev) => ({
          ...prev,
          location: {
            lat: e.latlng.lat,
            lng: e.latlng.lng,
          },
        }));
      },
    });
    return <Marker position={[form.location.lat, form.location.lng]} />;
  };

  const ResizeMap = () => {
    const map = useMap();
    useEffect(() => {
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
    }, [map]);
    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', form);
      alert('Mechanic registered successfully!');
      setForm({
        name: '',
        phone: '',
        experience: '',
        email: '',
        password: '',
        location: { lat: 20.5937, lng: 78.9629 },
      });
    } catch (err) {
      console.error(err);
      alert('Error registering mechanic');
    }
    finally{
      navigateTo('/login');
    }
  };

  return (
    <div style={containerStyle}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="card" style={cardStyle}>
              <div className="card-body p-5">
                {/* Header Section */}
                <div className="text-center mb-5">
                  <div className="d-inline-flex align-items-center justify-content-center bg-primary rounded-4 mb-3" 
                       style={{width: '80px', height: '80px'}}>
                    <i className="bi bi-tools text-white" style={{fontSize: '2rem'}}></i>
                  </div>
                  <h2 className="fw-bold text-dark mb-2">Join Our Team</h2>
                  <p className="text-muted">Register as a professional mechanic</p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="row g-4">
                    {/* Personal Information */}
                    <div className="col-12">
                      <h5 className="fw-bold text-dark mb-3">
                        <i className="bi bi-person-circle me-2 text-primary"></i>
                        Personal Information
                      </h5>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold text-secondary">Full Name</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0">
                          <i className="bi bi-person text-primary"></i>
                        </span>
                        <input
                          type="text"
                          className="form-control border-start-0 py-3"
                          name="name"
                          placeholder="Enter your full name"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold text-secondary">Phone Number</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0">
                          <i className="bi bi-telephone text-primary"></i>
                        </span>
                        <input
                          type="tel"
                          className="form-control border-start-0 py-3"
                          name="phone"
                          placeholder="Enter your phone number"
                          value={form.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold text-secondary">Experience (Years)</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0">
                          <i className="bi bi-award text-primary"></i>
                        </span>
                        <input
                          type="number"
                          className="form-control border-start-0 py-3"
                          name="experience"
                          placeholder="Years of experience"
                          value={form.experience}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    {/* Account Information */}
                    <div className="col-12 mt-5">
                      <h5 className="fw-bold text-dark mb-3">
                        <i className="bi bi-shield-lock me-2 text-primary"></i>
                        Account Information
                      </h5>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold text-secondary">Email Address</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0">
                          <i className="bi bi-envelope text-primary"></i>
                        </span>
                        <input
                          type="email"
                          className="form-control border-start-0 py-3"
                          name="email"
                          placeholder="Enter your email"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold text-secondary">Password</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-end-0">
                          <i className="bi bi-lock text-primary"></i>
                        </span>
                        <input
                          type="password"
                          className="form-control border-start-0 py-3"
                          name="password"
                          placeholder="Create a password"
                          value={form.password}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    {/* Location Selection */}
                    <div className="col-12 mt-5">
                      <h5 className="fw-bold text-dark mb-3">
                        <i className="bi bi-geo-alt me-2 text-primary"></i>
                        Service Location
                      </h5>
                      <p className="text-muted mb-3">Click on the map to select your service area</p>
                      <div style={mapContainerStyle}>
                        <MapContainer
                          center={[form.location.lat, form.location.lng]}
                          zoom={5}
                          style={{ height: '100%', width: '100%' }}
                        >
                          <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                          />
                          <LocationMarker />
                          <ResizeMap />
                        </MapContainer>
                      </div>
                      <small className="text-muted mt-2 d-block">
                        Selected Location: {form.location.lat.toFixed(4)}, {form.location.lng.toFixed(4)}
                      </small>
                    </div>

                    {/* Submit Button */}
                    <div className="col-12 mt-5">
                      <button 
                        type="submit" 
                        className="btn btn-primary btn-lg w-100 fw-bold py-3"
                        style={{borderRadius: '12px'}}
                      >
                        <i className="bi bi-check-circle me-2"></i>
                        Register as Mechanic
                      </button>
                    </div>

                    <div className="col-12 text-center mt-4">
                      <p className="text-muted mb-0">
                        Already have an account? 
                        <a href="/login" className="text-primary fw-semibold ms-1">Sign in here</a>
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;