import React, { useState } from 'react'

const App = () => {

  const [Data, setData] = useState([])

  const getData=async ()=>{
      const response= await fetch('https://picsum.photos/200/300')
      
      const newData=[...Data]
      newData.push(response.url);
      setData(newData);
      
  }


  return (
    <div className='parent'>

      <button onClick={getData}>Get Data</button>

      <div className='allimg'>
        {Data.map((x)=>{

          return <img src={x} alt="" />


        })}


      </div>
    
    
    
    
    
    
    
    
    </div>
  )
}

export default App