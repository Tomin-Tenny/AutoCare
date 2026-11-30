
import React from 'react'
import { Link } from 'react-router-dom'
import { FaCar, FaGasPump, FaTools, FaChartLine } from 'react-icons/fa'

function Home() {
    return (
        <div className="home-page">

            <div className="home-hero text-center">
                <FaCar className="home-icon" />

                <h1>Welcome to AutoCare</h1>

                <h4>Your Complete Vehicle Management System</h4>

                <p>
                    Manage your vehicles, track fuel expenses,
                    monitor service records and keep everything
                    about your vehicles in one place.
                </p>

                <Link to="/vehicles" className="btn btn-primary me-2">
    Get Started
</Link>

<Link to="/dashboard" className="btn btn-outline-light">
    View Dashboard
</Link>
            </div>

            <div className="container mt-5">
                <h2 className="text-center mb-4">What You Can Do</h2>

                <div className="row g-4">

                    <div className="col-md-3">
                        <div className="home-card">
                            <FaCar />
                            <h5>Vehicle Management</h5>
                            <p>Add, update and manage all your vehicles.</p>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="home-card">
                            <FaGasPump />
                            <h5>Fuel Tracking</h5>
                            <p>Track fuel usage and monitor expenses.</p>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="home-card">
                            <FaTools />
                            <h5>Service History</h5>
                            <p>Maintain your vehicle service records.</p>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="home-card">
                            <FaChartLine />
                            <h5>Expense Reports</h5>
                            <p>View your vehicle expenses in one dashboard.</p>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Home
