

const SingleFakeData = ({singleData}) => {
    const {name, age, profession} = singleData;
    return (
        <div>
            <h1>Name : {name} </h1>
            <h2>Age : {age} </h2>
            <h3>Profession : {profession} </h3>
        </div>
    );
};

export default SingleFakeData;