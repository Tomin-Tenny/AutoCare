
import React, { useState } from 'react'
import { addVehicleAPI } from '../services/allAPI'

function AddVehicle() {

    const [vehicle, setVehicle] = useState({
        vehicleName: '',
        vehicleType: '',
        brand: '',
        model: '',
        registrationNumber: '',
        fuelType: '',
        year: ''
    })

    const handleChange = (e) => {
        setVehicle({
            ...vehicle,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = async (e) => {
    e.preventDefault()

    try {
        const result = await addVehicleAPI(vehicle)

        console.log(result.data)
        alert('Vehicle added successfully!')

    } catch (error) {
        console.log(error)
        alert('Something went wrong!')
    }
}

    return (
        <>
            <h2>Add New Vehicle</h2>
            <p>Register your vehicle with AutoCare.</p>

            <div className="card shadow-sm p-4 mt-4">

<form onSubmit={handleSubmit}>
    
                    <div className="mb-3">
                        <label className="form-label">Vehicle Name</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Eg: My Bullet"
                            name="vehicleName"
                            value={vehicle.vehicleName}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Vehicle Type</label>
                        <select
                            className="form-select"
                            name="vehicleType"
                            value={vehicle.vehicleType}
                            onChange={handleChange}
                        >
                            <option value="">Select Vehicle Type</option>
                            <option value="Bike">Bike</option>
                            <option value="Car">Car</option>
                            <option value="Car">Truck</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Brand</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Eg: Royal Enfield"
                            name="brand"
                            value={vehicle.brand}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Model</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Eg: Bullet Electra"
                            name="model"
                            value={vehicle.model}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Registration Number</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Eg: KL-XX-XXXX"
                            name="registrationNumber"
                            value={vehicle.registrationNumber}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Fuel Type</label>
                        <select
                            className="form-select"
                            name="fuelType"
                            value={vehicle.fuelType}
                            onChange={handleChange}
                        >
                            <option value="">Select Fuel Type</option>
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
                            placeholder="Eg: 2015"
                            name="year"
                            value={vehicle.year}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Add Vehicle
                    </button>

                </form>

            </div>
        </>
    )
}

export default AddVehicle
