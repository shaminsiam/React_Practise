
const Header = () => {

    function update(){
        alert('I am Alert');
    }
    return (
        <div>
            <h1 className="background bg-red-500">I learn React tutorial </h1>
            <button onClick={update} className="background bg-red-500">I am a Button</button>
        </div>
    );
};

export default Header;