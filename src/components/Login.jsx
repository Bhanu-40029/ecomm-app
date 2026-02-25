import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./style.css"

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  
const handleLogin=()=>{
const users = JSON.parse(localStorage.getItem("users")) || [];

  const validUser = users.find(
    u => u.username === username && u.password === password
  );

  if (validUser) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", username);
    navigate("/products1");
  } else {
    alert("Invalid username or password");
  }
}
  return (
    <>
      <Header />
      <div className="login-container">
           <form className="login-form" onSubmit={(e) => e.preventDefault()}>
           <h2>Login</h2>
      
    <input
      type="text"
      placeholder="Username"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
      required
    /> 
    <select name="" id="">
      <option value="">Select Option</option>
      <option value="admin">Admin</option>
      <option value="user">User</option>
    </select>

    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
    />

    <button type="submit" onClick={handleLogin}>
      Login
    </button>
    <p>
    New user? <Link to="/signup">Register here</Link>
   </p>
  </form>
</div>
  
      <Footer />
    </>
  );
}

export default Login;
