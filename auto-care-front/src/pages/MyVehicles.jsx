
import React, { useEffect, useState } from 'react'

import {
    getAllVehiclesAPI,
    deleteVehicleAPI,
    updateVehicleAPI,
    getAllFuelRecordsAPI,
    deleteFuelRecordAPI,
    getAllServiceRecordsAPI,
    deleteServiceRecordAPI
} from '../services/allAPI'
import { useNavigate } from 'react-router-dom'

function MyVehicles() {

    const [vehicles, setVehicles] = useState([])
    const [editingVehicle, setEditingVehicle] = useState(null)
    // filtering
    const [searchKey, setSearchKey] = useState('')
    // vehicles details
    const navigate = useNavigate()

    // Fetch all vehicles when page loads
    useEffect(() => {
        getVehicles()
    }, [])

    // Get vehicles from backend
    const getVehicles = async () => {
        try {
            const result = await getAllVehiclesAPI()
            setVehicles(result.data)
        } catch (error) {
            console.log(error)
        }
    }

    // Delete vehicle and its related records
    const handleDelete = async (id) => {

        try {

            const confirmDelete = window.confirm(
                'Are you sure? This will also delete all fuel and service records for this vehicle.'
            )

            if (!confirmDelete) return

            // Get all fuel records
            const fuelResult = await getAllFuelRecordsAPI()

            // Find fuel records belonging to this vehicle
            const relatedFuelRecords = fuelResult.data.filter(
                (item) => String(item.vehicleId) === String(id)
            )

            // Delete related fuel records
            for (const item of relatedFuelRecords) {
                await deleteFuelRecordAPI(item.id)
            }

            // Get all service records
            const serviceResult = await getAllServiceRecordsAPI()

            // Find service records belonging to this vehicle
            const relatedServiceRecords = serviceResult.data.filter(
                (item) => String(item.vehicleId) === String(id)
            )

            // Delete related service records
            for (const item of relatedServiceRecords) {
                await deleteServiceRecordAPI(item.id)
            }

            // Finally delete the vehicle
            await deleteVehicleAPI(id)

            alert('Vehicle and all related records deleted successfully!')

            setEditingVehicle(null)
            getVehicles()

        } catch (error) {

            console.log(error)

            alert(
                'Unable to complete deletion. Please check your records.'
            )
        }
    }

    // Select vehicle for editing
    const handleEdit = (item) => {
        setEditingVehicle(item)
    }

    // Update editing form values
    const handleEditChange = (e) => {
        setEditingVehicle({
            ...editingVehicle,
            [e.target.name]: e.target.value
        })
    }

    // Save updated vehicle
    const handleUpdate = async () => {

        try {

            await updateVehicleAPI(editingVehicle.id, editingVehicle)

            alert('Vehicle updated successfully!')

            setEditingVehicle(null)
            getVehicles()

        } catch (error) {

            console.log(error)

            alert('Unable to update vehicle')
        }
    }

    // Search vehicles by model or registration number
    const filteredVehicles = vehicles.filter((item) =>
        (item.model || '').toLowerCase().includes(searchKey.toLowerCase()) ||
        (item.registrationNumber || '').toLowerCase().includes(searchKey.toLowerCase())
    )

    return (
        <>

            <h2>My Vehicles</h2>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search vehicles by model name or number"
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
            />

            <p>All your registered vehicles.</p>

            {/* Edit Vehicle Form */}
            {editingVehicle && (

                <div className="card shadow-sm p-4 mb-4">

                    <h4>Edit Vehicle</h4>

                    <div className="mb-3">
                        <label className="form-label">Vehicle Name</label>
                        <input
                            type="text"
                            className="form-control"
                            name="vehicleName"
                            value={editingVehicle.vehicleName}
                            onChange={handleEditChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Vehicle Type</label>
                        <select
                            className="form-select"
                            name="vehicleType"
                            value={editingVehicle.vehicleType}
                            onChange={handleEditChange}
                        >
                            <option value="Bike">Bike</option>
                            <option value="Car">Car</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Brand</label>
                        <input
                            type="text"
                            className="form-control"
                            name="brand"
                            value={editingVehicle.brand}
                            onChange={handleEditChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Model</label>
                        <input
                            type="text"
                            className="form-control"
                            name="model"
                            value={editingVehicle.model}
                            onChange={handleEditChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Registration Number</label>
                        <input
                            type="text"
                            className="form-control"
                            name="registrationNumber"
                            value={editingVehicle.registrationNumber}
                            onChange={handleEditChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Fuel Type</label>
                        <select
                            className="form-select"
                            name="fuelType"
                            value={editingVehicle.fuelType}
                            onChange={handleEditChange}
                        >
                            <option value="Petrol">Petrol</option>
                            <option value="Diesel">Diesel</option>
                            <option value="Electric">Electric</option>
                            <option value="CNG">CNG</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Manufacturing Year</label>
                        <input
                            type="number"
                            className="form-control"
                            name="year"
                            value={editingVehicle.year}
                            onChange={handleEditChange}
                        />
                    </div>

                    <button
                        className="btn btn-success me-2"
                        onClick={handleUpdate}
                    >
                        Save Changes
                    </button>

                    <button
                        className="btn btn-secondary mt-2"
                        onClick={() => setEditingVehicle(null)}
                    >
                        Cancel
                    </button>

                </div>
            )}

            {/* Display Vehicle Cards */}
            <div className="row mt-4">

                {filteredVehicles.length === 0 && (
                    <p className="text-secondary">No vehicles found.</p>
                )}

                {filteredVehicles.map((item) => (

                    <div className="col-md-6 mb-4" key={item.id}>

                        <div
                            className="card shadow-sm p-3"
                            onClick={() => navigate(`/vehicle/${item.id}`)}
                            style={{ cursor: 'pointer' }}
                        >

                            <h5>{item.vehicleName}</h5>

                            <p>Type: {item.vehicleType}</p>
                            <p>Brand: {item.brand}</p>
                            <p>Model: {item.model}</p>
                            <p>Registration: {item.registrationNumber}</p>
                            <p>Fuel: {item.fuelType}</p>
                            <p>Year: {item.year}</p>

                            <button
                                className="btn btn-warning me-2"
                                onClick={(e) => {
                                    e.stopPropagation()
                                    handleEdit(item)
                                }}
                            >
                                Edit
                            </button>

                            <button
                                className="btn btn-danger mt-2"
                                onClick={(e) => {
                                    e.stopPropagation()
                                    handleDelete(item.id)
                                }}
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </>
    )
}

export default MyVehicles
