import React from "react";
import { ArrowRight } from "lucide-react";

const Cards = ({data}) => {
    console.log(data)
  return (
    <div
      className="h-full w-1/3 rounded-3xl overflow-hidden shrink-0"
      style={{
        backgroundImage:
          `url(${data.img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full h-full flex flex-col p-6 justify-between">
        <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center text-xl font-medium ">
          {data.id}
        </div>

        <div className="flex flex-col gap-12">
          <p className="text-white leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente
            autem, unde molestias rem eligendi commodi.
          </p>
          <div className="flex justify-between items-center">
            <button className="bg-blue-500 px-8 py-1.5 rounded-2xl text-white font-100  ">
              {data.buttontext}
            </button>
            <ArrowRight className="text-white" size={25} strokeWidth={2.25} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
