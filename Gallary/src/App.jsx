import axios, { all } from 'axios'
import React, { useState } from 'react'




const App = () => {
  const [alldata, setalldata] = useState([])

  const Alldata=async ()=>{
    let response= await axios.get('https://picsum.photos/v2/list?page=2&limit=100');
    setalldata(()=> response.data)

  }
    const data2= ()=>{
    console.log(alldata[5])
  }





  return ( <div className='h-100% bg-black text-white'>
   <div className='flex justify-center item-center'><button className='bg-gray-700 px-10 py-4 rounded-xl m-2 font-bold' onClick={Alldata}>Get Gallary</button></div> 
    <div className='h-100% w-full flex flex-wrap gap-5'>


      {alldata.map((ele,idx)=>{
        return <img key={idx} className='h-100' src={ele.download_url} alt="" />

      })}


    </div>

  </div>
  )
}

export default App