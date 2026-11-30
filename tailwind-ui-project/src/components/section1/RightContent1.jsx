import React from 'react'
import { FaArrowRight } from "react-icons/fa";

const RightContent1 = (props) => {
    return (
        <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between'>
            <h2 className='text-2xl font-semibold h-12 w-12 rounded-full flex justify-center items-center bg-white'>{props.id+1}</h2>
            <div className='w-47 h-60 mt-40'>
                <p className='text-white text-xl leading-normal mt-20'>Prime customers, that have access to bank credit and are satisfied with the current product</p>
            </div>
            <div className='flex justify-between '>
                <button style={{ backgroundColor: props.backgroundColor, color: props.color }}  className='  text-white px-8 py-2 rounded-full font-medium'>{props.tag}</button>
                <button style={{ backgroundColor: props.backgroundColor, color: props.color }} className='text-white px-3 py-2 rounded-full font-medium'><FaArrowRight /></button>
            </div>
        </div>
    )
}

export default RightContent1
