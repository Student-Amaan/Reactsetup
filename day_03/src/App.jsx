import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Card from "./Components/Card";

function App() {
  const [count, setCount] = useState(0);

  let myObj = {
    name: "Aman",
    age: 20,
  }

  return (
    <>
      <h1 className="bg-pink-300 text-2xl rounded-2xl text-white p-3">
        tailwindCss test
      </h1>
      <Card username= "Amandansih" myObj = {myObj}/>
      <Card username= "waxir9"/>

      
    </>
  );
}

export default App;
