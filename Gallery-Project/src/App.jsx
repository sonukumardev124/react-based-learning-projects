import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {
  const [userData, setUserData] = useState([]);

  const getData = async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users')
    setUserData(response.data)
    console.log(response.data);

  }
  let printUserData = 'No Data available'

  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){
      return idx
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
