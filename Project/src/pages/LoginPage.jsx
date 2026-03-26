import React ,{useState} from 'react'
import { Link } from "react-router-dom";

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        const userData = { email, password };
        try {
            const res= await fetch('http://localhost:3000/api/users/login',{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });
            const data = await res.json();
          localStorage.setItem('token', data.token);
           localStorage.setItem("user", JSON.stringify(data.user)); 
          
        

            if (res.ok) {
                alert('Login successful');
                // Redirect to home page or dashboard
                window.location.href = '/';
            } else {
                alert(data.message || 'Login failed');
            }
            
           
            
        } catch (error) {
            alert('An error occurred during login');
            console.error('Error during login:', error);
            
        }
    }
  return (
    <div className="card p-4 shadow-sm">
      <h2 className="mb-4">Login</h2>
      <form onSubmit={handleLogin}>
       
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
       
        <button className="btn btn-success w-100">Login</button>
      </form>
      <p className="mt-3 text-center">
        Do not have account? <Link to="/register">register</Link>
      </p>
    </div>
  )
}

export default LoginPage
