import React from 'react'

const App = () => {

  const getData = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
    const data = await response.json()
    console.log(data);
    
  }
  return (
    <div className='h-screen w-full p-10 bg-blue-500'>
      <button className='px-6 py-4 rounded-xl w-fit bg-amber-200' onClick={getData}>Get Data</button>
    </div>
  )
}

export default App
