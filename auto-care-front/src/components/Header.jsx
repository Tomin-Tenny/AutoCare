
import React from 'react'
import { FaUserCircle } from 'react-icons/fa'

function Header() {
  return (
    <div className="header">

      <h4>Vehicle Management System</h4>

      <div className="header-user">
        <FaUserCircle size={25} />
        
      </div>

    </div>
  )
}

export default Header
