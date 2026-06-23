import React, { useState } from 'react';
import axios from 'axios';
import './style5.css'; // Import your CSS files
import { Navigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isLoggedIn, setIsLoggedInt] = useState(false);
  
    const handleLogin = async (e) => {
      e.preventDefault();
  
      try {
  
        const rawData = new FormData(e.target);
        const formData = Object.fromEntries(rawData);
        
        const response = await axios.post('/login',formData);
        const data =  response.data;
        console.log(response);
  
        if (data.password===formData.password) {
         
            setIsLoggedInt(true);
          // Handle successful login here, such as setting authentication token, etc.
        } else {
          setErrorMessage('Invalid credentials. Please try again.');
        }
      } catch (error) {
        setErrorMessage('User does not exist');
      }
    };
  return ( 
    
    <div className="bg10">
    <div className="bg2">
      {isLoggedIn ? <Navigate to ="/" /> : 
    <div className="wrapper">
    <form onSubmit={handleLogin}>        
    <h1>Login</h1>
        <div className="input-box">
          <input type="email" placeholder="Email" required  name='email'
           value={email} onChange={(e) => setEmail(e.target.value)} />
          <i className='bx bxs-user'></i>
        </div>
        <div className="input-box">
          <input type="password" placeholder="Password" required name='password'
          value={password} onChange={(e) => setPassword(e.target.value)}/>
          <i className='bx bxs-lock-alt'></i>
        </div>
        <div className="remember-forgot">
          <label><input type="checkbox" />Remember Me</label>
          {/* <a href="#">Forgot Password?</a> */}
        </div>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        <button type="submit" className="btn">Login</button>
        <div className="register-link ">
          <p9><b>Don't Have An Account ?</b>
          <Link to="/register">
            <b className='txtr'>Register</b>
          </Link>  
          {/* <Outlet /> */}
          </p9>
        </div>
      </form>
    </div>
    }
    </div>
    </div>
    
  );
}

export default LoginForm;
