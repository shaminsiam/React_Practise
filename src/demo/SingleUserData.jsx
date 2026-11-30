

const SingleUserData = ({singleData}) => {
    const {name, website, phone} = singleData;

    console.log(singleData);
    return (
        <div>
            <h1> {name} </h1>
            <h1> {website} </h1>
            <h1> {phone} </h1>
        </div>
    );
};

export default SingleUserData;