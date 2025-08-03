// Login.jsx
import React from 'react'
import { useState } from 'react'
import './Login.css'  
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [myemail, setMyemail] = useState("");
  const [mypassword, setMypassword] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginmessage, setLoginmessage] = useState("");
  const [registermessage, setRegistermessage] = useState("");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
  const navigate = useNavigate();

  const handlelogin = async (e)=> {
          e.preventDefault();
         setLoginmessage("")
     

    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({email: myemail , password : mypassword})
      });
     const result = await response.json();
     console.log(result)
      if (!response.ok) {
        throw new Error(result.message || "Login fails");
      }

      
      setLoginmessage(result.message || "Logged In");
      if (result.token) {
        localStorage.setItem("token", result.token);
      }
      navigate("/home");
      console.log(result);
    } catch (error) {
      setLoginmessage(error.message);
      console.error('Error:', error);
    }finally{
      setMyemail("");
        setMypassword(""); 
    }
  };
   

  const handleRegister = async (e)=>{
       e.preventDefault();
       setRegistermessage("")
      const data = { email, password };

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
         const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Registration failed");
      }
     
      
      setRegistermessage(result.message || "successfully registered");
        navigate("/home");
      console.log(result.message)
      console.log(result);
    } catch (error) {
      setRegistermessage(error.message);
      console.error('Error:', error);
    }finally{
      setEmail("");
       setPassword("");
    }
  };
  

  return (
    <div>
         <div className="container">
          <div className="login-form">
            <form onSubmit={handlelogin}>
               <label>
                Email:
                <input type="email" value={myemail} onChange={(e)=> setMyemail(e.target.value)}/>
               </label>
               <label>
                Password:
                <input type="password" value={mypassword} onChange={(e)=> setMypassword(e.target.value)}/>
               </label>
               <button type='submit'>Login</button>
            </form>
            {loginmessage}
          </div>
          <div className="register-form">
            <form onSubmit={handleRegister}>
               <label>
                Email:
                <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)}/>
               </label>
               <label>
                Password:
                <input type="password" value={password} onChange={(e)=> setPassword(e.target.value)}/>
               </label>
               <button type='submit'>Register</button>
            </form>
            {registermessage}
          </div>
         </div>
    </div>
  )
}
export default Login

 

// function PostDataForm() {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     const data = { username, email };

//     try {
//       const response = await fetch('https://api.example.com/users', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(data)
//       });

//       if (!response.ok) {
//         throw new Error('Something went wrong');
//       }

//       const result = await response.json();
//       setMessage('User successfully added!');
//       console.log(result);
//     } catch (error) {
//       setMessage('Error posting data');
//       console.error('Error:', error);
//     }
//   };

//   return (
//     <div>
//       <h2>Add a New User</h2>
//       <form onSubmit={handleSubmit}>
//         <label>
//           Username:
//           <input 
//             type="text" 
//             value={username} 
//             onChange={(e) => setUsername(e.target.value)} 
//           />
//         </label>
//         <br />
//         <label>
//           Email:
//           <input 
//             type="email" 
//             value={email} 
//             onChange={(e) => setEmail(e.target.value)} 
//           />
//         </label>
//         <br />
//         <button type="submit">Submit</button>
//       </form>
//       {message && <p>{message}</p>}
//     </div>
//   );
// }

// export default PostDataForm;

