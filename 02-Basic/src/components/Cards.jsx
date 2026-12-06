import React from "react";
import "./Style.css";

const Cards = (props) => {
  console.log(props.user);

  return (
    <>
      <div className="parent">
        <img src={props.user.img} alt="" />

        <p>{props.user.Name}</p>
        <p>
          discription Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          Facilis, nesciunt at rerum molestias deserunt veritatis!
        </p>
      </div>
    </>
  );
};

export default Cards;
