import React from "react";

const Card = (props) => {

    console.log(props)
  return (
    <div className="parent">
      <img src={props.clogo} alt="img"></img>
      <h3 className="name">{props.eName}</h3>

      <p className="username">{props.uname}</p>
      <p className="description">
        {props.disc}
      </p>
      <button >Apply Now</button>
    </div>
  );
};

export default Card;
