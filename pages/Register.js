import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {

    axios.post("http://localhost:5000/register", {
      name,
      email,
      password
    })
    .then(() => {
      alert("Registration successful");
      navigate("/");
    })
    .catch(() => {
      alert("Error registering");
    });

  };

  return (
    <div style={{textAlign: "center", marginTop: "100px"}}>

      <h2>Register</h2>

      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      /><br/><br/>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      /><br/><br/>

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      /><br/><br/>

      <button onClick={handleRegister}>Register</button>

      <p onClick={() => navigate("/")} style={{cursor: "pointer"}}>
        Already have account? Login
      </p>

    </div>
  );
}

export default Register;
