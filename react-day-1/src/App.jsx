import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import ProtectedRoutes from "./components/ProtectedRoutes";
import Forms from './pages/Forms';
import Jopapply from './pages/Jopapply';
import Jobs from './pages/Jobs';
import Details from './pages/Details';
import Application from './pages/Application';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forms" element={<Forms />} />
        <Route path="/jopapply" element={<Jopapply />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/products/:id" element={<Details />} />
        <Route path="/application" element={<Application />} />
        <Route path="/dashboard" element={
          <ProtectedRoutes>
            <Dashboard />
          </ProtectedRoutes>
        } />
          <Route path="/home" element={
          <ProtectedRoutes>
            <Home />
          </ProtectedRoutes>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App