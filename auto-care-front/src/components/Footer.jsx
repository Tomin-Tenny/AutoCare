
import React from 'react'
import { FaCar } from 'react-icons/fa'

function Footer() {
    return (
        <footer className="footer">
            <div>
                <FaCar className="me-2" />
                <strong>AutoCare</strong>
            </div>

            <p>Vehicle Management System</p>

            <small>
                © {new Date().getFullYear()} AutoCare. All Rights Reserved.
            </small>
        </footer>
    )
}

export default Footer
