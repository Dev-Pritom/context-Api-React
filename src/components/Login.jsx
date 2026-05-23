import React from 'react'
import { useState,useContext } from 'react'
import UserContext from '../context/UserContext'
function Login() {
    const [username, setuserName] = useState('')
    const [password,setPassword] =useState('')    
    const {setUser} =useContext(UserContext)
    const handlesubmit=(e)=>{
     e.preventDefault()
     setUser({username})
    }
  return (
      <div>
      <h2>Login</h2>
      <input type="text" placeholder='Enter Username' value={username} onChange={(e)=>setuserName(e.target.value)}/>
      {" "}
      <input type='password'placeholder='Enter Password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
   
      <button onClick={handlesubmit}>Submit</button> </div>
  )
}

export default Login

