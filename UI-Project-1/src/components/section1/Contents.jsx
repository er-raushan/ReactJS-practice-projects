import React from 'react'
import LeftContents from './LeftContents'
import RightContent from './RightContent'

const Contents = (props) => {
     
  return (
    <div className='grow flex px-12 py-8 gap-5' >
        <LeftContents />
        <RightContent data={props.data}/>




    </div>
  )
}

export default Contents