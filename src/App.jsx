import Arrays from "./demo/Products";

const App = () => {

    const arrays = [
      { name: 'Nokia', price: 20000 },
      { name: 'Samsung', price: 30000 },
      { name: 'iphone', price: 50000 }
    ];

    const forAlert = () =>{
        alert('Alerting')
    }

    return (
        <div>
          {
            arrays.map((array, index) => (
              <Arrays key={index} array={array}
              alert = {forAlert} />
            ))
          }
        </div>
    );
};

export default App;