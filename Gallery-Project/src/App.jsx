
import React, { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [userData, setUserData] = useState([])

  const getData = async () => {
    try {
      const response = await axios.get('https://picsum.photos/v2/list?page=3&limit=30')
      setUserData(response.data)
    } catch (error) {
      console.log('Error fetching data:', error)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  let printUserData = <h2>No data available</h2>

  if (userData.length > 0) {
    printUserData = userData.map((elem) => {
      return (
        <div key={elem.id}>
          <a href={elem.url} target="_blank" rel="noreferrer">
            <div className="h-44 w-48 rounded-xl overflow-hidden bg-white">
              <img className="h-full w-full object-cover" src={elem.download_url} alt={elem.author} />
            </div>
            <h2 className="font-bold text-lg text-gray-400 m-2">
              {elem.author}
            </h2>
          </a>
        </div>
      )
    })
  }

  return (
    <div className="min-h-screen p-4 lg:bg-black sm:bg-pink-600 md:bg-red-500 text-white overflow-auto">
      <div className="flex flex-wrap gap-5">
        {printUserData}
      </div>
    </div>
  )
}

export default App
