import React from "react";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Register from "../pages/Register.jsx";
import Login from "../pages/Login.jsx";
import MechanicDashboard from "../pages/MechanicDashboard.jsx";
import UserRegister from "../pages/UserRegister.jsx";
import UserLogin from "../pages/UserLogin.jsx";
import FindMechanics from "../pages/FindMechanics.jsx";
import UserDashboard from "../pages/UserDashboard.jsx";
import Navbar from "../components/Navbar.jsx";
import Contact from "../pages/Contact.jsx";

function App() {
  // const user = JSON.parse(localStorage.getItem("user"));
  // const userToken = user?.token;
  // const tokenExpiry = userToken?.expiry;

  // const isTokenValid =
  //   userToken && (!tokenExpiry || new Date(tokenExpiry) > new Date());
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/findMechanics" element={<FindMechanics />} />
        <Route path="/userDashboard" element={<UserDashboard />} />

        <Route path='/' element={<UserLogin />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<MechanicDashboard />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
