import { useState } from 'react'
import './App.css'
import Cards from './components/Cards'


function App() {



  return (
  <>
  <h2 className='Heading' > Total Cards</h2>


  <Cards  user={{Name:"Raushan",age:34,gender:"Male",img:"https://images.pexels.com/photos/247478/pexels-photo-247478.jpeg?cs=srgb&dl=dawn-landscape-mountains-247478.jpg&fm=jpg"}}/>


  </>
  
  )
}

export default App
