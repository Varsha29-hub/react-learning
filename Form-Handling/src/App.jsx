import React from 'react'

const App = () => {
  function submitted(e){
    e.preventDefault()            //Used to prevent form from reloading
    console.log("Form is submitted")
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitted(e)
      }}>
        <input type='text' placeholder='Enter your name'></input>
        <button> Submit</button>
      </form>
    </div>
  )
}

export default App
