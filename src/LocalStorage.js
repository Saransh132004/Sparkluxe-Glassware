import React, { useState, useEffect } from "react";

const localStorage = () => {
  // Initialize state for the user's name
  const [username, setUsername] = useState("");

  // Function to handle input changes
  const handleInputChange = (e) => {
    setUsername(e.target.value);
  };

  // Function to save the username to local storage
  const saveUsername = () => {
    localStorage.setItem("username", username);
  };

  // Function to retrieve the username from local storage
  const loadUsername = () => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  };

  // Load the username from local storage when the component mounts
  useEffect(() => {
    loadUsername();
  }, []);

  return (
    <div>
      <h1>Hello, {username || "Guest"}!</h1>
      <input
        type="text"
        placeholder="Enter your name"
        value={username}
        onChange={handleInputChange}
      />
      <button onClick={saveUsername}>Save Name</button>
    </div>
  );
};

export default localStorage;
