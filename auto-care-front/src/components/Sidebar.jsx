
import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaCar, FaGasPump, FaTools, FaHome } from 'react-icons/fa'

function Sidebar() {
  return (
    <div className="sidebar">

      <NavLink to="/" className="sidebar-title">
    <FaCar /> AutoCare
</NavLink>

      <ul className="sidebar-menu">

       <li>
    <NavLink to="/dashboard">
        <FaHome /> Dashboard
    </NavLink>
</li>

        <li>
          <NavLink to="/vehicles">
            <FaCar /> My Vehicles
          </NavLink>
        </li>

        <li>
          <NavLink to="/add-vehicle">
            <FaCar /> Add Vehicle
          </NavLink>
        </li>

        <li>
          <NavLink to="/fuel">
            <FaGasPump /> Fuel Records
          </NavLink>
        </li>

        <li>
          <NavLink to="/service">
            <FaTools /> Service Records
          </NavLink>
        </li>

      </ul>

    </div>
  )
}

export default Sidebar
