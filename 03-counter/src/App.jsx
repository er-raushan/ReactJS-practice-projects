import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <div className="parent">
        <h2>Just a Counter</h2>
        <h4>{count}</h4>
        <div>
        <button onClick={() => {setCount(count + 1);}}>Increment</button>

        <button onClick={() => {if (count > 0) {setCount(count - 1);} }}> Decrement
        </button></div>
      </div>
    </>
  );
}

export default App;
