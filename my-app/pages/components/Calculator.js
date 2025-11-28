import { useState } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    setDisplay(display + value);
  };

  const handleClear = () => {
    setDisplay("");
  };

  const handleEquals = () => {
    try {
      setDisplay(eval(display).toString());
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <div>
      <input
        id="display"
        value={display}
        readOnly
        style={{ width: "200px", marginBottom: "10px" }}
      />

      <div>
        {[1,2,3,4,5,6,7,8,9,0].map(n => (
          <button key={n} id={`btn-${n}`} onClick={() => handleClick(n.toString())}>
            {n}
          </button>
        ))}

        <button id="btn-plus" onClick={() => handleClick("+")}>+</button>
        <button id="btn-minus" onClick={() => handleClick("-")}>-</button>
        <button id="btn-multiply" onClick={() => handleClick("*")}>*</button>
        <button id="btn-divide" onClick={() => handleClick("/")}>/</button>

        <button id="btn-equals" onClick={handleEquals}>=</button>
        <button id="btn-clear" onClick={handleClear}>C</button>
      </div>
    </div>
  );
}
