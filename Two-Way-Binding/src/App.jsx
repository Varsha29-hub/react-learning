import React from 'react'
import { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState("");       // title is intialized with an empty string
  function formSubmit(e){
    e.preventDefault()
    console.log("Form is submitted by",title)   // title displays what user typed in the input 
    setTitle('')                               //we want input to be set empty again without reloadi
  }

  return (
    <div>
      <form onSubmit={(e) =>{
        formSubmit(e)
      }}> 
        <input type="text" 
        placeholder='enter your name' 
        value={title}                                     // input value gets title's value
        onChange={(e) => { setTitle(e.target.value)}}>    // setTitle gets the value what user types 
        </input>
        <button >Submit</button>
      </form>
    </div>
  )
}

export default App
