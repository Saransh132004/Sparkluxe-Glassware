import React, { useState } from 'react';
import './style2.css'; // Import your CSS file
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function RegistrationForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [gender, setGender] = useState('');
  const navigate = useNavigate()
  // const [registered, setRegis] = useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('/submit', {
        firstName,
        lastName,
        age,
        email,
        password,
        gender,
      });

      console.log(response);

      if (response.status === 201) {
      window.alert('Form submitted successfully');
      navigate("/login")
        // Optionally, reset form fields
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      // Handle error
    }
  };
 
  
  return (
    
    <>
    <div className='bg3'>
    <div className="main">
      <div className="register">
        <h2>REGISTER HERE</h2>
        <form id="register" onSubmit={handleSubmit}>
          <label>First name:</label>
          <br />
          <input
            type="text"
            name="fname"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Enter your First name"
          />
          <br /><br />
          <label>Last name:</label>
          <br />
          <input
            type="text"
            name="lname"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Enter your last name"
          />
          <br /><br />
          <label>Your Age:</label>
          <br />
          <input
            type="number"
            name="age"
            value={age}
            onChange={(e) => {
              const newAge = parseInt(e.target.value, 10);
              if (!isNaN(newAge) && newAge >= 0) {
                setAge(newAge.toString());
              } else {
                // Handle invalid input (e.g., show an error message)
              }
            }}
            placeholder="Age?"
          />
          <br /><br />
          <label>Email:</label>
          <br />
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your Valid Email"
          />
          <br /><br />
          <label>Password:</label>
          <br />
          <input
            type="text"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password in letters only"
          />
          <br /><br />
          <label>Gender:</label>
          <br />
          &nbsp;&nbsp;&nbsp;
          <input
            type="radio"
            name="gender"
            id="male"
            value="Male"
            checked={gender === 'Male'}
            onChange={(e) => setGender(e.target.value)}
          />
          &nbsp;
          <span id="male">Male</span>
          &nbsp;&nbsp;&nbsp;
          <input
            type="radio"
            name="gender"
            id="female"
            value="Female"
            checked={gender === 'Female'}
            onChange={(e) => setGender(e.target.value)}
          />
          &nbsp;
          <span id="female">Female</span>
          <br /><br />
          {/* <a href='/Login'> */}
            <input type="submit" id="submit" name="submit" value="Submit" onClick={handleSubmit}/>
            {/* </a> */}
        </form>
      </div>
    </div>
    </div>
    </>
  );
}

export default RegistrationForm;
