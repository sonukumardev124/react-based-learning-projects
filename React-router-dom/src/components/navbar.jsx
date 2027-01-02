import React from 'react'

const Navbar = () => {
    return (
        <div className='nav text-2xl font-medium bg-gray-800'>
            <h3>Sheryians</h3>
            <div className="flex items-center text-xl font-medium gap-40">
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
            </div>
        </div>
    )
}

export default Navbar
