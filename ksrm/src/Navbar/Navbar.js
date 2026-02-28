import { Link } from 'react-router-dom';
import './Navbar.css'
function Navbar(){
    return(
        <>
         <nav><ul class="nav">
                <li><Link to="/home">Home</Link></li>
                <li><Link to="/department">Department</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/login">Login/Signup</Link></li>
            </ul>
        </nav>
        </>
    )
}
export default Navbar;