
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Card from './components/Card';

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1);

  const getData = async () => {
    try {
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=25`)
      setUserData(response.data)
    } catch (error) {
      console.log('Error fetching data:', error)
    }
  }

  useEffect(() => {
    getData()
  }, [index])

  let printUserData = <h2 className='text-gray-500 text-lg  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h2>

  if (userData.length > 0) {
    printUserData = userData.map((elem) => {
      return (
        <div key={elem.id}>
          <Card elem={elem} />
        </div>
      )
    })
  }

  return (
    <div className="min-h-screen p-4 lg:bg-black sm:bg-pink-600 md:bg-red-500 text-white overflow-auto">
      <div className="flex flex-wrap gap-5 p-3">
        {printUserData}
      </div>
      <div className='flex justify-center gap-6 p-4'>
        <button style={{ opacity: index === 1 ? 0.5 : 1 }} disabled={index === 1}
          onClick={() => {
            if (index > 1) {
              (setIndex(index - 1))
              setUserData([])
            }
          }}
          className='bg-amber-500  cursor-pointer active:scale-95 text-black rounded px-6 py-3 font-bold'>Prev</button>
        <h4 className='text-xl font-semibold flex items-center justify-center'>Page {index}</h4>
        <button onClick={() => {
          (setIndex(index + 1))
          setUserData([])

        }}
          className='bg-amber-500  cursor-pointer active:scale-95 text-black rounded px-6 py-3 font-bold'>Next</button>
      </div>
    </div >
  )
}

export default App
