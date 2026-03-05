import React, { useState } from "react";

function App() {
  /* You will need to use many state to keep the input values and other needs */
  const [valueA, setValueA] = useState("");
  const [valueB, setValueB] = useState("");
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);

  /* You will need some function to handle the key pressed and button events */
  function onA(event) {
    setValueA(event.target.value);
  }

  function onB(event) {
    setValueB(event.target.value);
  }

  function computeSum() {
    // Convert strings to numbers
    const numA = parseFloat(valueA);
    const numB = parseFloat(valueB);
    
    // Check if both values are valid numbers
    if (isNaN(numA) || isNaN(numB) || valueA === "" || valueB === "") {
      setResult("A and B shall be number!");
      setIsError(true);
    } else {
      // Calculate the sum
      const sum = numA + numB;
      setResult(sum);
      setIsError(false);
    }
  }

  return (
    <main>
      <h1>Calculator</h1>

      <div>
        <label>A =</label>
        <input 
          onChange={onA} 
          value={valueA}
        />
      </div>

      <div>
        <label>B =</label>
        <input 
          onChange={onB} 
          value={valueB}
        />
      </div>

      <div>
        <label>A + B =</label>

        {/* When Compute button is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
        <input 
          disabled 
          value={result}
          style={{ color: isError ? "red" : "black" }}
        />
      </div>
      
      <button onClick={computeSum}>Compute</button>
    </main>
  );
}

export default App;