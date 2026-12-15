import React, { useState } from "react";

const App = () => {
  const [num, setnum] = useState(0);

  function increase() {
    setnum(num + 1);
  }
  function decrease() {
    setnum(num - 1);
  }
  function jumpByfive() {
    setnum(num + 5);
  }
  function reset() {
    setnum(num * 0);
  }

  return (
    <div className="container">
      <h1 className="heading">Play with Number</h1>
      <h1 className="numBox">{num}</h1>
      <div className="button-div">
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={jumpByfive}>Add +5</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default App;
