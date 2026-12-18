import axios from 'axios'
import { useState } from 'react'

const App = () => {

  const [data, setData] = useState([])
  const getData = async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users')
    setData(response.data);
  }
  return (
    <div className='h-screen w-full p-10 bg-blue-500'>
      <button className='px-6 py-4 rounded-xl w-fit bg-amber-200' onClick={getData}>Get Data</button>
      <div>
        {data.map(function(elem,idx){
          return <h3 className='text-2xl text-white'>Hello Sonu {elem.name} {idx+1}</h3>
        })}
      </div>
    </div>
  )
}

export default App
