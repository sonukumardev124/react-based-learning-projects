// import React from 'react'
import RightContent1 from './RightContent1'

const RightCard = ({elem, idx}) => {
    // destructuring
    const {backgroundColor, color, img, tag, intro} = elem;
    return (
        <div className='h-full shrink-0 w-80 overflow-hidden relative rounded-4xl'>
            <img className='h-full w-full object-cover' src={img} alt='img' />    
            <RightContent1 intro={intro} backgroundColor={backgroundColor} color={color} id={idx} tag={tag}/> 
        </div>

    )
}

export default RightCard
