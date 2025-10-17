import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)

  // let counter = 5;

  const addValue = () => {
    if (counter < 20) {
      // counter = counter + 1;
      setCounter(counter + 1);
    } else {
      alert("Value cannot increase to 20");
    }
  }

  const removeValue = () => {
    if (counter > 0) {
      setCounter(counter - 1); 
    } else {
      alert("Value cannot decrease to 0");
    }
  }

  return (
    <>
      <h1>Abhishek with React Code</h1>
      <h2>Counter Value: {counter}</h2>

      <button
      onClick={addValue}>Add Value {counter}</button>
      <br />
      <button
      onClick={removeValue}>Remove Value</button>
      <footer>{counter}</footer>
    </>
  )
}

export default App


// Assigment 
// Ques- Project me value don't want to increase 20 and Value don't want to decrease 0.