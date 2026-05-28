import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function SignUp() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  function handleRegister() {
    if (!username || !email || !password || !confirmPassword) {
  alert("Please fill all fields");
      return;
    }

    if (password === confirmPassword) {

      alert('Registration successful!');

      navigate('/');

    } else {

      alert('Passwords do not match');

    }
  }

  return (
    <div className="container">

      <h2>Sign Up</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <button onClick={handleRegister}>
        Sign Up
      </button>

    </div>
  );
}

export default SignUp;