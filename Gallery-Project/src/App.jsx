import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {
  const [userData, setUserData] = useState([]);

  const getData = async () => {
    const response = await axios.get('https://picsum.photos/v2/list?page=3&limit=30')
    setUserData(response.data)
    console.log(response.data);

  }
  let printUserData = 'No data available'
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <div key={idx}>
        <a href={elem.url} target='_blank'>
          <div className='h-44 w-48 rounded-xl overflow-hidden bg-white'>
            <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
          </div>
          <h2 className='font-bold text-lg text-gray-400 m-2'>{elem.author}</h2>
        </a >
      </div>
    })
  }
  return (
    <div className="h-screen p-4 lg:bg-black  sm:bg-pink-600 md:bg-red-500 text-white overflow-auto">
      <button onClick={getData} className='bg-green-500 px-5 py-3 rounded text-white mb-3 active:scale-95'>Get Data</button>
      <div className='flex flex-wrap gap-5'>{printUserData}</div>
    </div>
  )
}

export default App
