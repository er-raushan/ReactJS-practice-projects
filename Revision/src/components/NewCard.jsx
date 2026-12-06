import React from 'react'
import {MoveRight} from 'lucide-react'

const NewCard = ({url,title}) => {

    console.log(url)
  return (
        <div className="newCard">
      <div className="imgdiv"><img src={url} alt="" /></div>
      <div className="content">
        <h1 className="title">{title}</h1>
        <p className="des">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Natus, temporibus.</p>
        <button className="explore">Explore <MoveRight color="blue" size={18} strokeWidth={2.25} /> </button>

      </div>

      </div>
  )
}

export default NewCard