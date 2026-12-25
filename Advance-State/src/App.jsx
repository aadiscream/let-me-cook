import React, { useState } from "react";

const App = () => {
  const [tilte, settilte] = useState("");

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          settilte("");
          console.log(e);
        }}
      >
        <input
          placeholder="enter your name"
          type="text"
          value={tilte}
          onChange={(e) => {
            settilte(e.target.value);
          }}
        ></input>
        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;
