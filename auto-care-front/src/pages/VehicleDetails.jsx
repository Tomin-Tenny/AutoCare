
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import {
    getAllVehiclesAPI,
    getAllFuelRecordsAPI,
    getAllServiceRecordsAPI
} from '../services/allAPI'

function VehicleDetails() {

    const { id } = useParams()

    const [vehicle, setVehicle] = useState(null)
    const [fuelRecords, setFuelRecords] = useState([])
    const [serviceRecords, setServiceRecords] = useState([])

    useEffect(() => {
        getVehicleDetails()
        getFuelRecords()
        getServiceRecords()
    }, [id])

    // Get selected vehicle
    const getVehicleDetails = async () => {
        try {
            const result = await getAllVehiclesAPI()

            const selectedVehicle = result.data.find(
                (item) => String(item.id) === String(id)
            )

            setVehicle(selectedVehicle)
        } catch (error) {
            console.log(error)
        }
    }

    // Get fuel records of selected vehicle
    const getFuelRecords = async () => {
        try {
            const result = await getAllFuelRecordsAPI()

            const filteredRecords = result.data.filter(
                (item) => String(item.vehicleId) === String(id)
            )

            setFuelRecords(filteredRecords)
        } catch (error) {
            console.log(error)
        }
    }

    // Get service records of selected vehicle
    const getServiceRecords = async () => {
        try {
            const result = await getAllServiceRecordsAPI()

            const filteredRecords = result.data.filter(
                (item) => String(item.vehicleId) === String(id)
            )

            setServiceRecords(filteredRecords)
        } catch (error) {
            console.log(error)
        }
    }

    // Calculate expenses
    const totalFuelExpense = fuelRecords.reduce(
        (sum, item) => sum + Number(item.total || 0), 0
    )

    const totalServiceExpense = serviceRecords.reduce(
        (sum, item) => sum + Number(item.cost || 0), 0
    )

    if (!vehicle) {
        return <h4 className="text-light p-4">Loading vehicle details...</h4>
    }

    return (
        <div className="container-fluid p-4">

            <h2 className="text-light mb-4">Vehicle Details</h2>

            {/* Vehicle Information */}
            <div className="card shadow-sm p-4 mb-4">

                <h4>{vehicle.vehicleName}</h4>

                <div className="row mt-3">

                    <div className="col-md-4">
                        <p><strong>Vehicle Type:</strong> {vehicle.vehicleType}</p>
                        <p><strong>Brand:</strong> {vehicle.brand}</p>
                        <p><strong>Model:</strong> {vehicle.model}</p>
                    </div>

                    <div className="col-md-4">
                        <p><strong>Registration:</strong> {vehicle.registrationNumber}</p>
                        <p><strong>Fuel Type:</strong> {vehicle.fuelType}</p>
                        <p><strong>Year:</strong> {vehicle.year}</p>
                    </div>

                    <div className="col-md-4">
                        <p><strong>Fuel Expenses:</strong> ₹{totalFuelExpense}</p>
                        <p><strong>Service Expenses:</strong> ₹{totalServiceExpense}</p>
                        <p>
                            <strong>Total Expenses:</strong> ₹
                            {totalFuelExpense + totalServiceExpense}
                        </p>
                    </div>

                </div>
            </div>

            {/* Fuel and Service History */}
            <div className="row">

                {/* Fuel History */}
                <div className="col-md-6 mb-4">

                    <div className="card shadow-sm p-3 h-100">

                        <h4 className="mb-3">Fuel History</h4>

                        {fuelRecords.length === 0 ? (
                            <p>No fuel records found.</p>
                        ) : (

                            fuelRecords.map((item) => (

                                <div className="border rounded p-3 mb-3" key={item.id}>

                                    <p><strong>Date:</strong> {item.date}</p>
                                    <p><strong>Quantity:</strong> {item.quantity} L</p>
                                    <p><strong>Price per litre:</strong> ₹{item.price}</p>
                                    <p><strong>Total:</strong> ₹{item.total}</p>
                                    <p><strong>Odometer:</strong> {item.odometer} km</p>

                                </div>

                            ))

                        )}

                    </div>
                </div>

                {/* Service History */}
                <div className="col-md-6 mb-4">

                    <div className="card shadow-sm p-3 h-100">

                        <h4 className="mb-3">Service History</h4>

                        {serviceRecords.length === 0 ? (
                            <p>No service records found.</p>
                        ) : (

                            serviceRecords.map((item) => (

                                <div className="border rounded p-3 mb-3" key={item.id}>

                                    <p><strong>Date:</strong> {item.date}</p>
                                    <p><strong>Service Type:</strong> {item.serviceType}</p>
                                    <p><strong>Description:</strong> {item.description}</p>
                                    <p><strong>Service Center:</strong> {item.serviceCenter}</p>
                                    <p><strong>Cost:</strong> ₹{item.cost}</p>
                                    <p><strong>Odometer:</strong> {item.odometer} km</p>

                                </div>

                            ))

                        )}

                    </div>
                </div>

            </div>

        </div>
    )
}

export default VehicleDetails
