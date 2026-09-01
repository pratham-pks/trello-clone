import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    try{
      await axios.post(
        process.env.REACT_APP_API + "/api/auth/register",
        { name,email,password }
      );

      alert("Account created");
      navigate("/");
    }catch{
      alert("Register failed");
    }
  };

  return (
    <div
      style={{
        minHeight:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        background:"linear-gradient(135deg,#e0e7ff,#f8fafc)"
      }}
    >

      <div
        style={{
          padding:40,
          borderRadius:20,
          backdropFilter:"blur(12px)",
          background:"rgba(255,255,255,0.7)",
          boxShadow:"0 10px 25px rgba(0,0,0,0.1)",
          width:320
        }}
      >

        <h2>Create Account</h2>

        <input
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          style={{width:"100%",marginBottom:10}}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          style={{width:"100%",marginBottom:10}}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          style={{width:"100%",marginBottom:20}}
        />

        <button onClick={handleRegister} style={{width:"100%"}}>
          Register
        </button>

        <p
          style={{marginTop:15,cursor:"pointer",color:"#007aff"}}
          onClick={()=>navigate("/")}
        >
          Already have account? Login
        </p>

      </div>

    </div>
  );
}

export default Register;