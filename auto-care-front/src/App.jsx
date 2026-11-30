
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import AddVehicle from './pages/AddVehicle'
import MyVehicles from './pages/MyVehicles'
import FuelRecords from './pages/FuelRecords'
import ServiceRecords from './pages/ServiceRecords'
import VehicleDetails from './pages/VehicleDetails'

import './App.css'

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">
                <Sidebar />

                <div className="main-content">
                    <Header />

                    <div className="page-content">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/vehicles" element={<MyVehicles />} />
                            <Route path="/add-vehicle" element={<AddVehicle />} />
                            <Route path="/fuel" element={<FuelRecords />} />
                            <Route path="/service" element={<ServiceRecords />} />
                            <Route path="/vehicle/:id" element={<VehicleDetails />} />
                        </Routes>
                    </div>

                    <Footer />
                </div>
            </div>
        </BrowserRouter>
    )
}

export default App
