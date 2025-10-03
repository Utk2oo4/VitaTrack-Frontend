import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import { patients as initialPatients } from './data';

function App() {
  const [user, setUser] = useState(null);
  const [patients, setPatients] = useState(initialPatients);

  const navigate = useNavigate();

  const handleLogin = (username) => {
    if (username.toLowerCase() === "doctor") {
      const newUser = { username, role: "doctor" };
      setUser(newUser);
      navigate("/doctor");
    } else {
      const patient = patients.find(p => p.name.toLowerCase() === username.toLowerCase());
      if (patient) {
        const newUser = { username, role: "patient", id: patient.id };
        setUser(newUser);
        navigate("/patient");
      } else {
        alert("User not found! Please try 'doctor' or a patient name like 'John Doe'.");
      }
    }
  };

  const handleUpdatePatient = (updatedPatient) => {
    setPatients(currentPatients =>
      currentPatients.map(p => p.id === updatedPatient.id ? updatedPatient : p)
    );
  };

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      <Route
        path="/doctor"
        element={
          user?.role === 'doctor' ? (
            <DoctorDashboard patients={patients} onUpdatePatient={handleUpdatePatient} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/patient"
        element={
          user?.role === 'patient' ? (
            <PatientDashboard
              patient={patients.find(p => p.id === user.id)}
              onUpdatePatient={handleUpdatePatient}
            />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  )
}

export default AppWrapper;
