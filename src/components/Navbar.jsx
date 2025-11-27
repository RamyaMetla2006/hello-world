import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🎓 University</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/departments">Departments</Link></li>
        <li><Link to="/students">Students</Link></li>
        <li><Link to="/faculty">Faculty</Link></li>
        <li><Link to="/courses">Courses</Link></li>
        <li><Link to="/projects">Projects</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
