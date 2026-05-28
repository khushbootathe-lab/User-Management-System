import { useState } from "react";
import { Link } from "react-router-dom";

function AddUser() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    console.log({ id, name, phone, address, email });

    setName("");
    setId("");
    setPhone("");
    setAddress("");
    setEmail("");
  }

  return (
    <div className="container1">
      <h2>Add User</h2>

<div className="container">
    
        <input type="text" placeholder="id" value={id} onChange={(e) => setId(e.target.value)} />   
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input type="tel" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} /> 

        <input type="address" placeholder="address" value={address} onChange={(e) => setAddress(e.target.value)} />

      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /> 
      
        <button onClick={handleSubmit}>Add User</button>
      
      
      <Link to="/">Home</Link>  
      </div>  
      

      
    </div>
  );
}

export default AddUser;