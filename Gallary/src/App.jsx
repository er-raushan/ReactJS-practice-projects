import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [Gal, setGal] = useState([]);
  const [index, setindex] = useState(2);

  let allimgData = async () => {
    let response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=12`,
    );
    console.log(response.data);
    setGal(() => response.data);
  };

  useEffect(() => {
    allimgData();
  }, [index]);

  let userData = "Loading ...";

  return (
    <div className="h-screen w-full bg-black py-2 flex flex-col justify-around">

      <div className="w-full flex flex-wrap justify-between px-2">
        {
          (userData = Gal.map((ele, idx) => {
            return (
              <a key={idx} href={ele.url} target="_blank">
                <div>

                  <div className="h-49 w-88 rounded-lg overflow-hidden">
                    <img
                      className="h-full w-full object-cover"
                      src={ele.download_url}
                      alt=""
                    />
                  </div>
                  <h3 className='w-full font-semibold text-lg text-center tracking-wider py-1 text-white'>{ele.author}</h3>


                </div>
              </a>
            );
          }))
        }
      </div>

      <div className="w-full flex justify-center items-center">
        <button className='bg-yellow-300 px-5 py-1 text-black font-bold rounded-lg'
        
        onClick={()=>{setindex(index-1)}} style={{opacity:index===1?0.5:1}}>Prev</button>
        <div className="mx-5 text-white">Page-{index}</div>

        <button className='bg-yellow-300 px-5 py-1 text-black font-bold rounded-lg'
        onClick={()=>{setindex(index+1)}}>Next</button>
      </div>
    </div>
  );
};

export default App;
