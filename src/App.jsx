// import Arrays from "./demo/Products";

import { useEffect, useState } from "react";
import SingleUserData from "./demo/SingleUserData";



const App = () => {
  const [allData, setAllData] = useState([]);
  

  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => setAllData(data))
  },[])

  


    return (
      <div className="grid grid-cols-3 gap-3">
          <h1> Data: {allData.length} </h1>
          {
            allData.map(singleData => <SingleUserData
            key = {singleData.id}
            singleData = {singleData}
            />)
          }
        </div>
    );
  };


export default App;