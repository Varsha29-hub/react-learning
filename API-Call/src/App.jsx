import axios from 'axios'

const App = () => {

/*  Using fetch()
 const apiCall=async ()=>{
      const response=await fetch('https://jsonplaceholder.typicode.com/todos/1')
      const data= await response.json()
    console.log(data)

  } */

 const apiCall= async () =>{
    const response= await axios.get('https://jsonplaceholder.typicode.com/todos/1')
    console.log(response.data)
   }

  return (
    <div>
      <button onClick={apiCall}>click</button>
    </div>
  )
}

export default App
