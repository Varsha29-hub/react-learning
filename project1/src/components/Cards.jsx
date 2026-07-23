import React from 'react'

const Cards = (props) => {
 
  return (
    <div className="cards">
      <img src={props.img}/>
      <h1>{props.user}</h1>
      <h1>Age={props.age}</h1>
      <p> Lorem ipsum dolor sit amet consectetur adipisicing elit.  </p>
      <button> View Profile</button>
    </div>

  )
}

export default Cards
