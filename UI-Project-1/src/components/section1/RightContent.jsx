import React from "react";
import Cards from './Cards'


const RightContent = (props) => {
     

  return (
    <div className="contentParent h-full w-2/3 flex gap-5 overflow-x-scroll overflow-hidden">

        {props.data.map((ele)=>{
            return <Cards data={ele}/>
        })}



        

    </div>
  );
};

export default RightContent;
