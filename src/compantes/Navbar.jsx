import { Link } from "react-router-dom";
export  const Navbar=()=>{
  return (
        <nav className="nav">
        <h2 >Book Service</h2>
        <div>
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
        <Link to="/books">Books</Link>
        <Link to="/contact">Contact</Link>
      </div>
      </nav>
  )
}
