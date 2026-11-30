
import React, { useEffect, useState } from 'react'

import {
    getAllServiceRecordsAPI,
    addServiceRecordAPI,
    deleteServiceRecordAPI,
    getAllVehiclesAPI,
    updateServiceRecordAPI
} from '../services/allAPI'

function ServiceRecords() {

    // Store registered vehicles
    const [vehicles, setVehicles] = useState([])

    // Store service records
    const [serviceRecords, setServiceRecords] = useState([])

    // Store editing record ID
    const [editId, setEditId] = useState(null)

    // Store selected vehicle for filtering
    const [selectedVehicle, setSelectedVehicle] = useState('')

    // Store form values
    const [service, setService] = useState({
        vehicleId: '',
        date: '',
        serviceType: '',
        description: '',
        serviceCenter: '',
        cost: '',
        odometer: ''
    })

    // Load data when page opens
    useEffect(() => {
        getVehicles()
        getServiceRecords()
    }, [])

    // Get all vehicles
    const getVehicles = async () => {
        try {
            const result = await getAllVehiclesAPI()
            setVehicles(result.data)
        } catch (error) {
            console.log(error)
        }
    }

    // Get all service records
    const getServiceRecords = async () => {
        try {
            const result = await getAllServiceRecordsAPI()
            setServiceRecords(result.data)
        } catch (error) {
            console.log(error)
        }
    }

    // Filter service records by vehicle
    const filteredServices = serviceRecords.filter((item) =>
        selectedVehicle === '' ||
        String(item.vehicleId) === String(selectedVehicle)
    )

    // Handle form inputs
    const handleChange = (e) => {
        setService({
            ...service,
            [e.target.name]: e.target.value
        })
    }

    // Edit service record
    const handleEdit = (item) => {

        setEditId(item.id)

        setService({
            vehicleId: item.vehicleId,
            date: item.date,
            serviceType: item.serviceType,
            description: item.description || '',
            serviceCenter: item.serviceCenter,
            cost: item.cost,
            odometer: item.odometer
        })

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    // Reset form
    const resetForm = () => {
        setService({
            vehicleId: '',
            date: '',
            serviceType: '',
            description: '',
            serviceCenter: '',
            cost: '',
            odometer: ''
        })

        setEditId(null)
    }

    // Submit service record
    const handleSubmit = async (e) => {

        e.preventDefault()

        // Check whether a vehicle is registered
        if (vehicles.length === 0) {
            alert('Please add a vehicle first!')
            return
        }

        // Check empty required fields
        if (
            !service.vehicleId ||
            !service.date ||
            !service.serviceType ||
            !service.serviceCenter.trim() ||
            service.cost === '' ||
            service.odometer === ''
        ) {
            alert('Please fill in all required fields!')
            return
        }

        // Validate service cost
        if (
            !Number.isFinite(Number(service.cost)) ||
            Number(service.cost) < 0
        ) {
            alert('Service cost cannot be negative!')
            return
        }

        // Validate odometer
        if (
            !Number.isFinite(Number(service.odometer)) ||
            Number(service.odometer) < 0
        ) {
            alert('Odometer cannot be negative!')
            return
        }

        // Validate future date
        const today = new Date()

        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0')
        ].join('-')

        if (service.date > todayString) {
            alert('Service date cannot be in the future!')
            return
        }

        try {

            // Check whether adding or updating
            if (editId !== null) {

                await updateServiceRecordAPI(editId, service)

                alert('Service record updated successfully!')

            } else {

                await addServiceRecordAPI(service)

                alert('Service record added successfully!')

            }

            // Reset form
            resetForm()

            // Refresh records
            getServiceRecords()

        } catch (error) {
            console.log(error)
            alert('Unable to save service record!')
        }
    }

    // Delete service record
    const handleDelete = async (id) => {

        try {

            await deleteServiceRecordAPI(id)

            alert('Service record deleted successfully!')

            if (editId === id) {
                resetForm()
            }

            getServiceRecords()

        } catch (error) {
            console.log(error)
            alert('Unable to delete service record!')
        }
    }

    return (
        <>
            <h2>Service Records</h2>

            {/* Vehicle Filter */}
            <div className="mb-3">
                <label className="form-label">Select Vehicle</label>

                <select
                    className="form-select"
                    value={selectedVehicle}
                    onChange={(e) => setSelectedVehicle(e.target.value)}
                >
                    <option value="">All Vehicles</option>

                    {vehicles.map((item) => (
                        <option key={item.id} value={item.id}>
                            {item.vehicleName} - {item.registrationNumber}
                        </option>
                    ))}
                </select>
            </div>

            <p>Track your vehicle maintenance and service expenses.</p>

            {/* Add / Edit Service Form */}
            <div className="card shadow-sm p-4 mt-4">

                <h5 className="mb-3">
                    {editId !== null ? 'Edit Service Record' : 'Add Service Record'}
                </h5>

                <form onSubmit={handleSubmit} noValidate>

                    {/* Select Vehicle */}
                    <div className="mb-3">
                        <label className="form-label">Select Vehicle</label>

                        <select
                            className="form-select"
                            name="vehicleId"
                            value={service.vehicleId}
                            onChange={handleChange}
                        >
                            <option value="">Select your vehicle</option>

                            {vehicles.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.vehicleName}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Service Date */}
                    <div className="mb-3">
                        <label className="form-label">Service Date</label>

                        <input
                            type="date"
                            className="form-control"
                            name="date"
                            value={service.date}
                            onChange={handleChange}
                            max={new Date().toLocaleDateString('en-CA')}
                        />
                    </div>

                    {/* Service Type */}
                    <div className="mb-3">
                        <label className="form-label">Service Type</label>

                        <select
                            className="form-select"
                            name="serviceType"
                            value={service.serviceType}
                            onChange={handleChange}
                        >
                            <option value="">Select Service Type</option>
                            <option value="General Service">General Service</option>
                            <option value="Oil Change">Oil Change</option>
                            <option value="Repair">Repair</option>
                            <option value="Tyre Change">Tyre Change</option>
                            <option value="Battery Replacement">Battery Replacement</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div className="mb-3">
                        <label className="form-label">Description</label>

                        <textarea
                            className="form-control"
                            placeholder="Describe the work performed"
                            name="description"
                            value={service.description}
                            onChange={handleChange}
                            rows="3"
                        ></textarea>
                    </div>

                    {/* Service Centre */}
                    <div className="mb-3">
                        <label className="form-label">Service Centre</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Eg: ABC Motors"
                            name="serviceCenter"
                            value={service.serviceCenter}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Service Cost */}
                    <div className="mb-3">
                        <label className="form-label">Service Cost (₹)</label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Eg: 1500"
                            name="cost"
                            value={service.cost}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                        />
                    </div>

                    {/* Odometer */}
                    <div className="mb-3">
                        <label className="form-label">Odometer Reading (KM)</label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Eg: 25000"
                            name="odometer"
                            value={service.odometer}
                            onChange={handleChange}
                            min="0"
                            step="1"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        {editId !== null ? 'Update Service Record' : 'Add Service Record'}
                    </button>

                    {editId !== null && (
                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={resetForm}
                        >
                            Cancel
                        </button>
                    )}

                </form>
            </div>

            {/* Display Service Records */}
            <div className="card shadow-sm p-4 mt-4">

                <h5 className="mb-3">
                    {selectedVehicle === ''
                        ? 'All Service Records'
                        : 'Vehicle Service History'}
                </h5>

                <div className="table-responsive">

                    <table className="table table-bordered table-hover">

                        <thead className="table-light">
                            <tr>
                                <th>Vehicle</th>
                                <th>Date</th>
                                <th>Service Type</th>
                                <th>Description</th>
                                <th>Service Centre</th>
                                <th>Cost</th>
                                <th>Odometer</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredServices.map((item) => {

                                const vehicle = vehicles.find(
                                    (v) => String(v.id) === String(item.vehicleId)
                                )

                                return (
                                    <tr key={item.id}>

                                        <td>
                                            {vehicle ? vehicle.vehicleName : 'Unknown Vehicle'}
                                        </td>

                                        <td>{item.date}</td>
                                        <td>{item.serviceType}</td>
                                        <td>{item.description}</td>
                                        <td>{item.serviceCenter}</td>
                                        <td>₹{Number(item.cost).toFixed(2)}</td>
                                        <td>{item.odometer} KM</td>

                                        <td>
                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() => handleEdit(item)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleDelete(item.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>
                                )
                            })}

                        </tbody>

                    </table>

                </div>

                {filteredServices.length === 0 && (
                    <p className="text-center text-muted">
                        No service records found for this vehicle.
                    </p>
                )}

            </div>

        </>
    )
}

export default ServiceRecords
