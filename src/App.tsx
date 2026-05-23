import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import { useAuth } from "./context/AuthContext";
import NavBar from "./components/NavBar";
import ArtisticBackground from "./components/ArtisticBackground";

export default function App() {
  return (
    <div className="min-h-screen">
      <ArtisticBackground />
      <NavBar />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<ProjectDetail />} />
          <Route path="/" element={<Navigate to="/projects" replace />} />
        </Routes>
      </div>
    </div>
  );
}
