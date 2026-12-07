import React from "react";
import Navbar from "./Navbar";
import Contents from "./Contents";

const Section1 = (props) => {

  return (
    <div className="h-screen w-full flex flex-col">
      <Navbar />
      <Contents data={props.data}/>
    
    </div>
  );
};

export default Section1;
