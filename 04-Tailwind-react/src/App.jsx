import { useState } from 'react'
import './App.css'
import Card from './components/Card'

function App() {
  
let data={username:"Raushan", date:"12-feb"}
  return (
   <>
   
   <Card data={data} /> "<br />
   </>
  )
}

export default App
