import logo from './logo.svg';
import './App.css';
import { useRef } from 'react';

function App() {
  const op1 = useRef();
  const op2 = useRef();
  const result = useRef();

  const multiply = () => {
    const num1 = Number(op1.current.value);
    const num2 = Number(op2.current.value);
    result.current.innerText = "Result:" + (num1 * num2);
  };
  return (
    <div className="container">
      <h1>
        Multiplication App
      </h1>
      <input type ="number" ref= {op1} placeholder= "Enter first number"/>
      <br></br>
      <input type ="number" ref= {op2} placeholder= "Enter second number"/>
      <br></br>
      <button onClick={multiply}>Multiply</button>
      <p ref={result}></p>
      </div>
  );
}

export default App;
