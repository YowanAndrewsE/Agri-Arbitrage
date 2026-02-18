import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    axios.post("http://localhost:5000/login", {
      email,
      password
    })
    .then(res => {
      alert("Login successful");
      navigate("/dashboard");
    })
    .catch(() => {
      alert("Invalid credentials");
    });

  };

  return (
    <div style={{textAlign: "center", marginTop: "100px"}}>

      <h2>Login</h2>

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

      <button onClick={handleLogin}>Login</button>

      <p onClick={() => navigate("/register")} style={{cursor: "pointer"}}>
        New user? Register here
      </p>

    </div>
  );
}

export default Login;
