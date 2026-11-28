const Arrays = (props) => {

  

    

    return (
        <div>
          <h1>Product Name: {props.array.name}</h1>
          <button onClick={props.alert}> Click For Alert </button>
        </div>
    );
};

export default Arrays;