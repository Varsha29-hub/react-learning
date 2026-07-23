import React from 'react'

const App = () => {
  localStorage.setItem("age","19")             //Store data

  const age=localStorage.getItem("age")        //Retrive data
  console.log(age)

  localStorage.removeItem("user")              //Remove data

  localStorage.clear()                         //clear data

  
  const car={                                       // Creating a JavaScript oject
    carName:'Maruthi',                  
    year:2012
  }
  localStorage.setItem("car",JSON.stringify(car))   /*Local storage only stores string 
                                                      so object is converted to string using JSON.stringify() */

  const cars= JSON.parse(localStorage.getItem("car")) //Json string is converted back into object using JSON.parse()
  console.log(cars)
  return (
    <div>
      APP
    </div>
  )
}

export default App
