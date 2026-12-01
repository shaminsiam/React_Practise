// import Arrays from "./demo/Products";

import { useEffect, useState } from "react";
import SingleFakeData from "./demo/SingleFakeData";




const App = () => {
  const [fakeData, setFakeData] = useState([]);
  

  useEffect(()=>{
    fetch('fakeData.json')
    .then(res => res.json())
    .then(data => setFakeData(data))
  },[])


    return (
      <div>
          Data Length : {fakeData.length}
          {
           fakeData.map(singleData =>(
            <SingleFakeData
            key={singleData.id}
            singleData={singleData}
            />
           ))
          }
        </div>
    );
  };


export default App;