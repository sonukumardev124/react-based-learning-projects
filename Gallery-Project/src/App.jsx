import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {
  const [userData, setUserData] = useState([]);

  const getData = async () => {
    const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=15')
    setUserData(response.data)
    console.log(response.data);

  }
  let printUserData = 'No data available'
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return <div>
        <img src={elem.download_url} alt="" />
        </div>
    })
  }
  return (
    <div className="h-screen p-4 bg-orange-500">
      <button onClick={getData} className='bg-green-500 px-5 py-3 rounded text-white mb-3 active:scale-95'>Get Data</button>
      <div>{printUserData}</div>
    </div>
  )
}

export default App
