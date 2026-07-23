import React from 'react'
import { useState } from 'react'

const App = () => {
  const [user, setUser] = useState({name:"Varsha", age:19});

  const changeUser=() =>{
    setUser(prev=>({...prev,name:"Shreya",age:21}))
  }
  return (
    <div>
      <h1> Name is: {user.name}</h1>
      <h1>Age is:{user.age}</h1>
      <button onClick={changeUser}> Click</button>
    </div>
  )
}

export default App
