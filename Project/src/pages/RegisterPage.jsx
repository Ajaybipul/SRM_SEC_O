import React from 'react'
import { useState } from 'react'
 import {Link} from "react-router-dom"

function RegisterPage() {
    const [username,setUsername]=useState('')
    const [email ,setEmail]= useState('')
    const[password ,setPassword]=useState('')
    const [role,setRole]=useState('user')

    const handleRegister=async(e)=>{
        e.preventDefault()
        const userData={username , email,password,role}
     
        try {

        const response = await fetch('http://localhost:3000/api/users/register',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(userData)
        })
        const data = await response.json()
        if(response.ok){
            alert('User registered successfully')
            // Redirect to login page or home page
          //  window.location.href = '/login'
        }
        else{
            alert(data.message || 'Registration failed')
        }
            
        } catch (error) {
            console.error('Error during registration:', error);
            alert('An error occurred during registration')
            
        }


    }


  return (
 <div className="card p-4 shadow-sm">
      <h2 className="mb-4">Register</h2>
      <form onSubmit={handleRegister}>
        <div className="mb-3">
          <label>Username</label>
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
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
        <div className="mb-3">
          <label>Role</label>
          <select
            className="form-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button className="btn btn-success w-100">Register</button>
      </form>
      <p className="mt-3 text-center">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}

export default RegisterPage

