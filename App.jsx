import { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom';

import './App.css';

import SignUp from './components/SignUp';
import Dashboard from './components/Dashboard';
import AddUser from './components/AddUser';
 function LoginForm() {

   const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

      const navigate = useNavigate();

      function handleLogin() {

  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  if (email === 'admin@example.com' && password === 'admin123') {

    alert('Login successful!');

    navigate('/Dashboard');

  } else {

    alert('Invalid email or password');

  }
}
   return (
      <div className='container'>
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
           
    <div className='button-container'>  
  <button onClick={handleLogin}>Login</button>

<Link to="/SignUp">Sign Up</Link>
</div>
      </div>
      
    ); 
 }
    
 
    function App() {
      return (
        <Router>          
          <Routes>
            <Route path="/" element={<LoginForm />} />
            <Route path="/Dashboard" element={<Dashboard />} />
<Route path="/SignUp" element={<SignUp />} />
<Route path="/AddUser" element={<AddUser />} />
         
          </Routes>
        </Router> 
      );
    }
    export default  App    
         
        

     
       
        
           
          

  