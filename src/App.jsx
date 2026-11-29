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

          <h2>Price:{price} </h2>
          <p>Price:{price} </p>
          <h4>Price :{price} </h4>
        </div>
    );
};

export default App;