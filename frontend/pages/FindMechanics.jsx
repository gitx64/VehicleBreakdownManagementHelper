import React, { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import markerIcon from 'leaflet/dist/images/marker-icon.png';
import marker2x from 'leaflet/dist/images/marker-icon-2x.png';
import shadow from 'leaflet/dist/images/marker-shadow.png';
import API from '../src/api/axios';
import { useNavigate } from 'react-router-dom';

L.Icon.Default.mergeOptions({
  iconRetinaUrl: marker2x,
  iconUrl: markerIcon,
  shadowUrl: shadow,
});


const wrenchIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/128/18911/18911242.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const getDistanceFromLatLon = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const LocationMarker = ({ setUserLocation }) => {
  useMapEvents({
    click(e) {
      setUserLocation({
        lat: e.latlng.lat,
        lng: e.latlng.lng,
      });
    },
  });
  return null;
};

const FindMechanics = () => {
  const [mechanics, setMechanics] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [filtered, setFiltered] = useState([]);
  const navigateTo = useNavigate("");

  useEffect(() => {
    API.get('/mechanic/all')
      .then(res => setMechanics(res.data));
  }, []);

  useEffect(() => {
    if (userLocation && mechanics.length) {
      const nearby = mechanics
        .map(m => {
          const distance = getDistanceFromLatLon(
            userLocation.lat,
            userLocation.lng,
            m.location.lat,
            m.location.lng
          );
          return { ...m, distance: distance.toFixed(2) };
        })
        .filter(m => m.distance < 20)
        .sort((a, b) => a.distance - b.distance);

      setFiltered(nearby);
    }
  }, [userLocation, mechanics]);

  const handleBook = async (m) => {
    const userName = JSON.parse(localStorage.getItem('user')).name;
    const userPhone = JSON.parse(localStorage.getItem('user')).phone;

    if (!userPhone) return;

    await API.post('/booking/create', {
      userId: JSON.parse(localStorage.getItem('user'))._id,
      userName,
      userPhone,
      userLocation,
      mechanicId: m._id,
      mechanicName: m.name,
      mechanicPhone: m.phone
    });

    alert('Assistance booked successfully!');
    navigateTo('/userDashboard')
  };

  return (
    <div 
      className="min-vh-100 d-flex align-items-center justify-content-center" 
      style={{
        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      {/* Background Pattern */}
      <div className="position-absolute w-100 h-100" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M30 30m-20 0a20,20 0 1,1 40,0a20,20 0 1,1 -40,0'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        zIndex: 1
      }}></div>

      <div className="container py-4" style={{ zIndex: 2, position: 'relative' }}>
        <div className="row justify-content-center">
          <div className="col-lg-10 col-xl-8">
            <div className="card border-0 shadow-lg" style={{
              borderRadius: '20px',
              backdropFilter: 'blur(10px)',
              background: 'rgba(255, 255, 255, 0.95)'
            }}>
              
              {/* Header */}
              <div className="card-header border-0 text-center py-4" style={{
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                borderRadius: '20px 20px 0 0'
              }}>
                <div className="d-inline-flex align-items-center justify-content-center mb-2" style={{
                  width: '60px',
                  height: '60px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '15px'
                }}>
                  <span style={{ fontSize: '28px' }}>🔧</span>
                </div>
                <h2 className="text-white fw-bold mb-0">Find Nearby Mechanics</h2>
              </div>

              <div className="card-body p-4">
                {/* Instructions */}
                <div className="text-center mb-4">
                  <p className="text-muted mb-0" style={{ fontSize: '15px' }}>
                    Click anywhere on the map to set your location and find mechanics within 20 km.
                  </p>
                </div>

                {/* Map Container */}
                <div className="mb-4" style={{
                  borderRadius: '15px',
                  overflow: 'hidden',
                  border: '3px solid',
                  borderImage: 'linear-gradient(135deg, #4facfe, #00f2fe) 1',
                  boxShadow: '0 8px 30px rgba(79, 172, 254, 0.2)'
                }}>
                  <MapContainer
                    center={[20.5937, 78.9629]}
                    zoom={5}
                    style={{ height: '450px', width: '100%' }}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {userLocation && (
                      <Marker
                        position={[userLocation.lat, userLocation.lng]}
                        icon={L.icon({
                          iconUrl: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png',
                          iconSize: [32, 32],
                          iconAnchor: [16, 32],
                        })}
                      >
                        <Popup className="text-center">
                          <div style={{ padding: '8px', fontWeight: 'bold', color: '#4facfe' }}>
                            You are here
                          </div>
                        </Popup>
                      </Marker>
                    )}

                    {filtered.map((m) => (
                      <Marker
                        key={m._id}
                        position={[m.location.lat, m.location.lng]}
                        icon={wrenchIcon}
                      >
                        <Popup>
                          <div className="card border-0 shadow-sm" style={{ 
                            width: "220px",
                            borderRadius: '12px',
                            overflow: 'hidden'
                          }}>
                            <div className="card-body p-3">
                              <h6 className="fw-bold mb-2" style={{ color: '#2d3748' }}>
                                {m.name}
                              </h6>
                              <div className="mb-3">
                                <div className="d-flex align-items-center mb-1">
                                  <span style={{ fontSize: '14px' }}>📞</span>
                                  <small className="text-muted ms-2">{m.phone}</small>
                                </div>
                                <div className="d-flex align-items-center mb-1">
                                  <span style={{ fontSize: '14px' }}>🛠</span>
                                  <small className="text-muted ms-2">{m.experience} years experience</small>
                                </div>
                                <div className="d-flex align-items-center">
                                  <span style={{ fontSize: '14px' }}>📍</span>
                                  <small className="fw-bold ms-2" style={{ color: '#4facfe' }}>
                                    {m.distance} km away
                                  </small>
                                </div>
                              </div>
                              <button
                                className="btn w-100 fw-medium py-2"
                                onClick={() => handleBook(m)}
                                style={{
                                  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                  border: 'none',
                                  borderRadius: '8px',
                                  color: 'white',
                                  fontSize: '14px'
                                }}
                              >
                                Book Assistance
                              </button>
                            </div>
                          </div>
                        </Popup>
                      </Marker>
                    ))}

                    <LocationMarker setUserLocation={setUserLocation} />
                  </MapContainer>
                </div>

                {/* Status Message */}
                {!userLocation ? (
                  <div className="alert border-0" style={{
                    background: 'rgba(79, 172, 254, 0.1)',
                    borderRadius: '12px',
                    border: '1px solid rgba(79, 172, 254, 0.2)'
                  }}>
                    <div className="d-flex align-items-center justify-content-center">
                      <span className="me-2" style={{ fontSize: '20px' }}>📍</span>
                      <span style={{ color: '#4facfe', fontWeight: '500' }}>
                        Please click on the map to select your location
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="alert border-0" style={{
                    background: 'rgba(40, 167, 69, 0.1)',
                    borderRadius: '12px',
                    border: '1px solid rgba(40, 167, 69, 0.2)'
                  }}>
                    <div className="text-center">
                      <div className="fw-bold mb-1" style={{ color: '#28a745' }}>
                        {filtered.length > 0 
                          ? `Found ${filtered.length} mechanics nearby!` 
                          : 'No mechanics found in your area'}
                      </div>
                      <small className="text-muted">
                        {filtered.length > 0 
                          ? 'Click on the 🔧 markers to view details and book services'
                          : 'Try selecting a different location on the map'}
                      </small>
                    </div>
                  </div>
                )}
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

export default FindMechanics;