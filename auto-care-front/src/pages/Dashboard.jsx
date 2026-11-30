
import React, { useEffect, useState } from 'react'

import {
    getAllVehiclesAPI,
    getAllFuelRecordsAPI,
    getAllServiceRecordsAPI
} from '../services/allAPI'

import { Pie } from 'react-chartjs-2'

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js'

import {
    FaCar,
    FaGasPump,
    FaTools,
    FaWallet
} from 'react-icons/fa'

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend)

function Dashboard() {

    const [vehicles, setVehicles] = useState([])
    const [fuelRecords, setFuelRecords] = useState([])
    const [serviceRecords, setServiceRecords] = useState([])

    // Load dashboard data
    useEffect(() => {
        getDashboardData()
    }, [])

    // Get all data from backend
    const getDashboardData = async () => {
        try {
            const vehicleResult = await getAllVehiclesAPI()
            const fuelResult = await getAllFuelRecordsAPI()
            const serviceResult = await getAllServiceRecordsAPI()

            setVehicles(vehicleResult.data)
            setFuelRecords(fuelResult.data)
            setServiceRecords(serviceResult.data)

        } catch (error) {
            console.log(error)
        }
    }

    // Calculate total fuel expenses
    const totalFuelExpenses = fuelRecords.reduce(
        (sum, item) => sum + Number(item.total || 0), 0
    )

    // Calculate total service expenses
    const totalServiceExpenses = serviceRecords.reduce(
        (sum, item) => sum + Number(item.cost || 0), 0
    )

    // Calculate total expenses
    const totalExpenses = totalFuelExpenses + totalServiceExpenses

    // Pie chart data
    const chartData = {
        labels: ['Fuel Expenses', 'Service Expenses'],

        datasets: [
            {
                label: 'Expenses',
                data: [totalFuelExpenses, totalServiceExpenses],
                backgroundColor: ['#ffc107', '#198754'],
                borderWidth: 1
            }
        ]
    }

    return (
        <div>

            <h3>Dashboard</h3>
            <p>Welcome to AutoCare!</p>

            {/* Dashboard Cards */}
            <div className="row mt-4">

                {/* Total Vehicles */}
                <div className="col-md-6 col-lg-3 mb-3">
                    <div className="card shadow-sm p-3 border-primary border-start border-4">

                        <h6>
                            <FaCar className="me-2 text-primary" />
                            Total Vehicles
                        </h6>

                        <h2>{vehicles.length}</h2>

                    </div>
                </div>

                {/* Fuel Expenses */}
                <div className="col-md-6 col-lg-3 mb-3">
                    <div className="card shadow-sm p-3 border-warning border-start border-4">

                        <h6>
                            <FaGasPump className="me-2 text-warning" />
                            Fuel Expenses
                        </h6>

                        <h2>₹{totalFuelExpenses.toFixed(2)}</h2>

                    </div>
                </div>

                {/* Service Expenses */}
                <div className="col-md-6 col-lg-3 mb-3">
                    <div className="card shadow-sm p-3 border-success border-start border-4">

                        <h6>
                            <FaTools className="me-2 text-success" />
                            Service Expenses
                        </h6>

                        <h2>₹{totalServiceExpenses.toFixed(2)}</h2>

                    </div>
                </div>

                {/* Total Expenses */}
                <div className="col-md-6 col-lg-3 mb-3">
                    <div className="card shadow-sm p-3 border-danger border-start border-4">

                        <h6>
                            <FaWallet className="me-2 text-danger" />
                            Total Vehicle Expenses
                        </h6>

                        <h2>₹{totalExpenses.toFixed(2)}</h2>

                    </div>
                </div>

            </div>

            {/* Expense Chart */}
            <div className="card shadow-sm p-4 mt-4">

                <h5 className="mb-4">Expense Overview</h5>

                <div style={{ width: '300px', margin: 'auto' }}>
                    <Pie data={chartData} />
                </div>

            </div>

        </div>
    )
}

export default Dashboard
