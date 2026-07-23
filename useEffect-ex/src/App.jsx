import React, { useEffect, useState } from 'react'

const App = () => {

  const [Num, setNum] = useState(0);
  const [Num2, setNum2] = useState(100);
  
  const numChange=() =>{                
    console.log("Num is changing")
  }
   const num2Change=() =>{            
    console.log("Num2 is changing")
  }

  useEffect(function(){               
    numChange()
  },[Num])

   useEffect(function(){
    num2Change()
  },[Num2])

  return (
    <div>
      <h1>Num is: {Num}</h1>
      <h2>Num2 is: {Num2}</h2>
      <button onClick={() =>{setNum(Num+1) }} >click</button>
      <button on onClick={() =>{setNum2(Num2+10)}}>click</button>
    </div>
  )
}
export default App
