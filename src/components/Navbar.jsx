import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="text-2xl flex gap-20 justify-center bg-slate-400 p-4 text-white">
            <Link to="/" className="hover:text-blue-500">Home</Link>
            <Link to="/about" className="hover:text-blue-500">About</Link>
            <Link to="/contact" className="hover:text-blue-500">Contact</Link>
            <Link to="/login" className="hover:text-blue-500">Login</Link>
        </nav>
            
        
    );
};

export default Navbar;