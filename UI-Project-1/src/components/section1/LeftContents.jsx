import React from "react";
import {ArrowUpRight} from 'lucide-react'

const LeftContents = () => {
  return (
    <div className=" h-full w-1/3 flex flex-col justify-between">
      <div className="flex flex-col gap-10">
        <h1 style={{lineHeight:"1.05"}} className="text-6xl font-medium px-5 text-black ">
          Prospective <br />
          Customer <br />
          Segmentation
        </h1>
        <p className="px-5 text-justify text-l">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deleniti non
          libero inventore mollitia adipisci Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, itaque.
        </p>
      </div>
        <div className="icons h-15 w-15 mx-5">
            <ArrowUpRight className="w-full h-full"/>
        </div>



    </div>
  );
};

export default LeftContents;
