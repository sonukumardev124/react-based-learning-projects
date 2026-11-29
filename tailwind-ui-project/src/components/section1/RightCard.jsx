import React from 'react'
import RightContent1 from './RightContent1'

const RightCard = () => {
    return (
        <div className='h-full w-80 overflow-hidden relative bg-red-500 rounded-4xl'>
            <img className='h-full w-full object-cover' src="https://plus.unsplash.com/premium_photo-1661765213398-c51562d8ce3c?q=80&w=626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
            <RightContent1 />
        </div>

    )
}

export default RightCard
