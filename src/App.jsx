// import Arrays from "./demo/Products";

import { useEffect, useState } from "react";



const App = () => {
  const [count, setCount] = useState(0);

  useEffect(()=>{
    alert('Alerting');
  },[])

  useEffect(()=>{
    alert('Count state was changed');
  },[count])

  const updateCounter = () => {
    setCount(count+1)
  }


    return (
      <div>
          <h1>Steps: {count} </h1>
          <button onClick={updateCounter}>
            Steps
          </button>
        </div>
    );
  };


export default App;