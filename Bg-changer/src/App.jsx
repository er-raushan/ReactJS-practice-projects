import { useState } from 'react'
import './App.css'
import ColorButtons from './Components/ColorButtons'

function App() {

  let [color,setcolor]=useState("bg-blue-500");

      let colordata={
      red:"bg-red-500",
      green:"bg-green-500",
      black:"bg-black ",
      gray:"bg-gray-500 ",
      blue:"bg-blue-500",
      yellow:"bg-yellow-500",
      pink:"bg-pink-500",
      orange:"bg-orange-500",
      purple:"bg-purple-500",
    }


  return (
  <>
  
  
  <div onClick={function(e){setcolor(e.target.className)}} className={`${color} w-full h-full flex justify-around items-end py-5 gap-1` }>

      <ColorButtons color="red" />
      <ColorButtons color="green" />
      <ColorButtons color="black" />
      <ColorButtons color="gray" />
      <ColorButtons color="blue" />
      <ColorButtons color="yellow" />
      <ColorButtons color="pink" />
      <ColorButtons color="orange" />
      <ColorButtons color="purple" />
    
  </div>
  </>
  )
}

export default App
