import { useState } from "react"
import './register.css';
import { Link } from "react-router-dom";


export function Register(){

    

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmpassword, setConfirmpassword] = useState('');
    const [message, setMessage]= useState('');


    function handleSubmit(event) {
  event.preventDefault();

  const normalizedEmail = email.trim().toLowerCase();
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  const alreadyRegistered = users.some(
    (user) => user.email.trim().toLowerCase() === normalizedEmail
  );

  if (alreadyRegistered) {
    setMessage("Already have an account with this email.");
    return;
  }

  const newUser = {
    username,
    email: normalizedEmail,
    password,
  };

  localStorage.setItem("users", JSON.stringify([...users, newUser]));
  setMessage("Account created. You can now sign in.");

  // Optional: send them to sign-in after a short pause so they can see the message.
  setTimeout(() => navigate("/login"), 1000);
}

    return(
        <>
        <div className="register-form">
            <h2>SignUp</h2>
            <form onSubmit={handleSubmit}>
                <input type="username" placeholder="Choose a Username" value={username} onChange={(e) => setUsername(e.target.value)}></input>
                <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                <input type="password" placeholder="Confirm password" value={confirmpassword} onChange={(e) => setConfirmpassword(e.target.value)}></input>

                <button type="submit">SignUp</button>
                <p>Alredy have an account? <Link to="/login">Sign in</Link></p>
            </form>

            {message && <p>{message}</p>}
        </div>
        
        </>
    )
}