import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [counter, setCount] = useState(0);
  // let counter = 0;
  const addValue = () => {
    if(counter < 20){
      setCount(counter + 1)
    }
    
      
    }
    
  
  const RemoveValue = () => {
    counter;
    if (counter > 0) {
      
       setCount(counter - 1);
    }
   
  };

  return (
    <>
      <h1>This is heading</h1>
      <h2>heading Two{counter}</h2>
      <button onClick={addValue}>add Value </button>
      <button onClick={RemoveValue}>remove Value </button>
      <p>Change number : {counter}</p>
    </>
  );
}

export default App;
