
import commonAPI from './axiosInstance'

// Get all vehicles
export const getAllVehiclesAPI = async () => {
    return await commonAPI.get('/vehicles')
}

// Add a vehicle
export const addVehicleAPI = async (vehicle) => {
    return await commonAPI.post('/vehicles', vehicle)
}

// Delete a vehicle
export const deleteVehicleAPI = async (id) => {
    return await commonAPI.delete(`/vehicles/${id}`)
}

// Update a vehicle
export const updateVehicleAPI = async (id, vehicle) => {
    return await commonAPI.put(`/vehicles/${id}`, vehicle)
}
// Get all fuel records
export const getAllFuelRecordsAPI = async () => {
    return await commonAPI.get('/fuelRecords')
}

// Add a fuel record
export const addFuelRecordAPI = async (fuelRecord) => {
    return await commonAPI.post('/fuelRecords', fuelRecord)
}

// Delete fuel record
export const deleteFuelRecordAPI = async (id) => {
    return await commonAPI.delete(`/fuelRecords/${id}`)
}
// Update fuel record
export const updateFuelRecordAPI = async (id, fuel) => {
    return await commonAPI.put(`/fuelRecords/${id}`, fuel)
}

// Get all service records
export const getAllServiceRecordsAPI = async () => {
    return await commonAPI.get('/serviceRecords')
}

// Add service record
export const addServiceRecordAPI = async (service) => {
    return await commonAPI.post('/serviceRecords', service)
}

// Delete service record
export const deleteServiceRecordAPI = async (id) => {
    return await commonAPI.delete(`/serviceRecords/${id}`)
}

// Update service record
export const updateServiceRecordAPI = async (id, service) => {
    return await commonAPI.put(`/serviceRecords/${id}`, service)
}