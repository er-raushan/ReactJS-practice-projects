import React from 'react'

const cards = ({data}) => {

    console.log(data)
  return (
          <div className="card" >
        <div className="img-container">
          <img
            src={data.image}
            alt="img"
          />
        </div>

        <div className="mid-content">
          <p>{data.date}</p>
          <h1>{data.title}</h1>
        </div>



        <p className="description">
          {data.description}
        </p>

        <div className="footer">
          <div>Read</div>
          <div>{data.views}</div>
          <div>Comments</div>
        </div>
      </div>
  )
}

export default cards