import React from 'react'
import Cards from './components/Cards'

const App = () => {

  return (
    <div className="parent">
      <Cards user="Varsha Shreenatha Upadhya" age={19} img="https://images.unsplash.com/photo-1777877714035-57392b1c99c4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDcxfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D"/>
      <Cards user="Veeksha Shreenatha Upadhya" age={13} img="https://images.unsplash.com/photo-1779544411744-b7c6185700d0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1Nnx8fGVufDB8fHx8fA%3D%3D"/>

    </div>

  )
}

export default App
