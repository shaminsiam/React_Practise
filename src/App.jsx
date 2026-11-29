// import Arrays from "./demo/Products";

import { useState } from "react";



const App = () => {

  const [price, setPrice] = useState(20);

  const increaseHandle = () => {
    setPrice(price + 1);
  };

  const decreaseHabdle = () => {
    setPrice(price - 1);
  };

    return (
      <div>
          <h1>Price:{price}</h1>
          <button onClick={increaseHandle}>
            Increase
          </button>

          <button onClick={decreaseHabdle}>
            Decrease
          </button>
        </div>
    );
};

export default App;