import React from 'react'
import Section1 from './components/section1/Section1'
import Section2 from './components/section2/Section2'
const App = () => {
  const users = [
    {
      img: 'https://plus.unsplash.com/premium_photo-1661765213398-c51562d8ce3c?q=80&w=626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Prime customers, that have access to bank credit and are satisfied with the current product',
      tag: 'Satisfied',
      backgroundColor: 'blue',
      color: 'white'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661631318298-a90d9e8003ab?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Prime customers, that have access to bank credit and are not satisfied with the current service',
      tag: 'Underserved',
      backgroundColor: 'blue',
      color: 'white'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661729968988-ca585d9da659?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Customers from near-prime and sub-prime sagments with no access to bank access to bank credit',
      tag: 'Underbanked',
      backgroundColor: '#c7f367',
      color: 'Black'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661770215081-5263b8e1e92c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro: 'Prime customers, that have access to bank credit and are not satisfied with the current service',
      tag: 'Underbanked',
      backgroundColor: 'pink',
      color: 'orange'
    }
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App
