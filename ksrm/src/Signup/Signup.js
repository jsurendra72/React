import './Signup.css'
function Signup(){
    return(
        <>
        <h2>Signup Page</h2>
        <label>Full Name:</label>
        <input type="text" placeholder='Enter your Full Name'></input><br></br>
        <label>Email:</label>
        <input type="email" placeholder='Enter your Email'></input><br></br>
        <label>Create Password:</label>
        <input type='password' placeholder='Enter your Password'></input><br></br>
        <label>Confirm Password:</label>
        <input type='password' placeholder='Confirm your Password'></input><br></br>
        <button>Signup</button>
        </>
    )
}
export default Signup;