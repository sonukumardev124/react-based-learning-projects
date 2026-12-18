import React from 'react'

const App = () => {
  const user = localStorage.getItem('name')
 const age = localStorage.getItem('age')
   console.log(age,user);
  return (
    <div className='text-3xl font-bold bg-gray-900 h-screen text-white w-full'>
      Hello World
    </div>
  )
}

export default App
