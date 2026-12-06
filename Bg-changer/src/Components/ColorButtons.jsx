import React from 'react'

function ColorButtons({color}) {

    // console.log(color)

    let colordata={
      
      red:"bg-red-500",
      green:"bg-green-500",
      black:"bg-black text-white",
      gray:"bg-gray-500 text-white",
      blue:"bg-blue-500",
      yellow:"bg-yellow-500",
      pink:"bg-pink-500",
      orange:"bg-orange-500",
      purple:"bg-purple-500",
    }

  return (
    <div>
        <button className={`${colordata[color]} px-4 rounded-sm border-2 border-black`}>{color[0].toUpperCase()+color.slice(1,)}</button>
      
    </div>
  )
}

export default ColorButtons;
