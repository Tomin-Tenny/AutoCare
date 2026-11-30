
import React, { useEffect, useState } from 'react'

import {
    getAllFuelRecordsAPI,
    addFuelRecordAPI,
    getAllVehiclesAPI,
    deleteFuelRecordAPI,
    updateFuelRecordAPI
} from '../services/allAPI'

function FuelRecords() {

    // Store registered vehicles
    const [vehicles, setVehicles] = useState([])

    // Store fuel records
    const [fuelRecords, setFuelRecords] = useState([])

    // Store editing record ID
    const [editId, setEditId] = useState(null)
    const [selectedVehicle, setSelectedVehicle] = useState('')

    // Store form values
    const [fuel, setFuel] = useState({
        vehicleId: '',
        date: '',
        quantity: '',
        price: '',
        total: '',
        odometer: ''
    })

    // Load data when page opens
    useEffect(() => {
        getVehicles()
        getFuelRecords()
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

    // Get all fuel records
    const getFuelRecords = async () => {
        try {
            const result = await getAllFuelRecordsAPI()
            setFuelRecords(result.data)
        } catch (error) {
            console.log(error)
        }
    }

    // Handle form inputs
    const handleChange = (e) => {

        const { name, value } = e.target

        const updatedFuel = {
            ...fuel,
            [name]: value
        }

        // Calculate total automatically
        if (name === 'quantity' || name === 'price') {

            const quantity = Number(updatedFuel.quantity) || 0
            const price = Number(updatedFuel.price) || 0

            updatedFuel.total = quantity * price
        }

        setFuel(updatedFuel)
    }

    // Edit fuel record
    const handleEdit = (item) => {

        setEditId(item.id)

        setFuel({
            vehicleId: item.vehicleId,
            date: item.date,
            quantity: item.quantity,
            price: item.price,
            total: item.total,
            odometer: item.odometer
        })

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    // Reset form
    const resetForm = () => {

        setFuel({
            vehicleId: '',
            date: '',
            quantity: '',
            price: '',
            total: '',
            odometer: ''
        })

        setEditId(null)
    }

    // Submit fuel record
    const handleSubmit = async (e) => {

        e.preventDefault()

        // Check whether a vehicle is registered
        if (vehicles.length === 0) {
            alert('Please add a vehicle first!')
            return
        }

        // Check empty required fields
        if (
            !fuel.vehicleId ||
            !fuel.date ||
            fuel.quantity === '' ||
            fuel.price === '' ||
            fuel.odometer === ''
        ) {
            alert('Please fill in all required fields!')
            return
        }

        // Validate quantity
        if (
            !Number.isFinite(Number(fuel.quantity)) ||
            Number(fuel.quantity) <= 0
        ) {
            alert('Fuel quantity must be greater than zero!')
            return
        }

        // Validate price
        if (
            !Number.isFinite(Number(fuel.price)) ||
            Number(fuel.price) <= 0
        ) {
            alert('Fuel price must be greater than zero!')
            return
        }

        // Validate odometer
        if (
            !Number.isFinite(Number(fuel.odometer)) ||
            Number(fuel.odometer) < 0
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

        if (fuel.date > todayString) {
            alert('Fuel date cannot be in the future!')
            return
        }

        try {

            // Calculate final total
            const updatedFuel = {
                ...fuel,
                quantity: Number(fuel.quantity),
                price: Number(fuel.price),
                total: Number(fuel.quantity) * Number(fuel.price),
                odometer: Number(fuel.odometer)
            }

            // Check whether adding or updating
            if (editId !== null) {

                await updateFuelRecordAPI(editId, updatedFuel)

                alert('Fuel record updated successfully!')

            } else {

                await addFuelRecordAPI(updatedFuel)

                alert('Fuel record added successfully!')

            }

            // Reset form
            resetForm()

            // Refresh records
            getFuelRecords()

        } catch (error) {
            console.log(error)
            alert('Unable to save fuel record!')
        }
    }

    // Delete fuel record
    const handleDelete = async (id) => {

        try {

            await deleteFuelRecordAPI(id)

            alert('Fuel record deleted successfully!')

            if (editId === id) {
                resetForm()
            }

            getFuelRecords()

        } catch (error) {
            console.log(error)
            alert('Unable to delete fuel record!')
        }
    }

    return (
        <>
            <h2>Fuel Records</h2>
            <div className="mb-3">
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
            <p>Track your vehicle fuel expenses and consumption.</p>

            {/* Add / Edit Fuel Form */}
            <div className="card shadow-sm p-4 mt-4">

                <h5 className="mb-3">
                    {editId !== null ? 'Edit Fuel Record' : 'Add Fuel Record'}
                </h5>

                <form onSubmit={handleSubmit} noValidate>

                    {/* Select Vehicle */}
                    <div className="mb-3">
                        <label className="form-label">Select Vehicle</label>

                        <select
                            className="form-select"
                            name="vehicleId"
                            value={fuel.vehicleId}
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

                    {/* Fuel Date */}
                    <div className="mb-3">
                        <label className="form-label">Fuel Date</label>

                        <input
                            type="date"
                            className="form-control"
                            name="date"
                            value={fuel.date}
                            onChange={handleChange}
                            max={new Date().toLocaleDateString('en-CA')}
                        />
                    </div>

                    {/* Fuel Quantity */}
                    <div className="mb-3">
                        <label className="form-label">Fuel Quantity (Litres)</label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Eg: 10"
                            name="quantity"
                            value={fuel.quantity}
                            onChange={handleChange}
                            min="0.01"
                            step="any"
                        />
                    </div>

                    {/* Price Per Litre */}
                    <div className="mb-3">
                        <label className="form-label">Price Per Litre (₹)</label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Eg: 105"
                            name="price"
                            value={fuel.price}
                            onChange={handleChange}
                            min="0.01"
                            step="any"
                        />
                    </div>

                    {/* Total Amount */}
                    <div className="mb-3">
                        <label className="form-label">Total Amount (₹)</label>

                        <input
                            type="number"
                            className="form-control"
                            name="total"
                            value={Number(fuel.total).toFixed(2)}
                            readOnly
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
                            value={fuel.odometer}
                            onChange={handleChange}
                            min="0"
                            step="1"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        {editId !== null ? 'Update Fuel Record' : 'Add Fuel Record'}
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

            {/* Display Fuel Records */}
            <div className="card shadow-sm p-4 mt-4">

                <h5 className="mb-3">All Fuel Records</h5>

                <div className="table-responsive">

                    <table className="table table-bordered table-hover">

                        <thead className="table-light">
                            <tr>
                                <th>Vehicle</th>
                                <th>Date</th>
                                <th>Quantity</th>
                                <th>Price/Litre</th>
                                <th>Total</th>
                                <th>Odometer</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {fuelRecords
                                .filter((item) =>
                                    selectedVehicle === '' ||
                                    String(item.vehicleId) === String(selectedVehicle)
                                )
                                .map((item) => {

                                    const vehicle = vehicles.find(
                                        (v) => String(v.id) === String(item.vehicleId)
                                    )

                                    return (
                                        <tr key={item.id}>

                                            <td>
                                                {vehicle ? vehicle.vehicleName : 'Unknown Vehicle'}
                                            </td>

                                            <td>{item.date}</td>
                                            <td>{item.quantity} L</td>
                                            <td>₹{Number(item.price).toFixed(2)}</td>
                                            <td>₹{Number(item.total).toFixed(2)}</td>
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

                {fuelRecords.length === 0 && (
                    <p className="text-center text-muted">
                        No fuel records available.
                    </p>
                )}

            </div>

        </>
    )
}

export default FuelRecords
