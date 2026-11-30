import React from 'react'
import LeftContent from './LeftContent'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right-content' className='h-full w-2/3 p-4 flex flex-nowrap gap-5 overflow-x-auto bg-blue-900'>
      {props.users.map(function (elem, idx) {
        return <RightCard elem={elem} idx={idx} key={idx} />
      })}
    </div>
  )
}

export default RightContent



