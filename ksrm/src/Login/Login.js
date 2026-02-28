import { Link } from "react-router-dom";
import Nav from "../Navbar/Navbar";
import './Login.css';

function Login() {
  return (
    <>
      <Nav />
      <div className="login-hero">
        <div className="login-card">
          <h2>Login to <span className="highlight">KSRM Portal</span></h2>
          <p className="tagline">Access your account and stay connected</p>
          
          <div className="input-group">
            <label>Email:</label>
            <input type="email" placeholder="Enter your email" />
          </div>

          <div className="input-group">
            <label>Password:</label>
            <input type="password" placeholder="Enter your password" />
          </div>

          <Link to="/home">
            <button className="login-btn">Login</button>
          </Link>
          <p className="extra-links">
            <Link to="/forgot">Forgot Password?</Link> | <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
