import React from 'react'
import { auth, googleProvider } from '../utils/firebase.js';
import { signInWithPopup } from 'firebase/auth';
import api from '../utils/axios.js';

function App() {

  const handleGoogleLogin = async (token) => {
    try{
      const {data}=await api.post("auth/login",{token})
      console.log(data);
    }
    catch(err){
      console.log(err);
    }
  }

  const googleLogin=async()=>{
    const data=await signInWithPopup(auth,googleProvider);
    const token=await data.user.getIdToken();
    console.log(token);
     console.log(data);
    await handleGoogleLogin(token);
   
  }
  return (
    <div><button onClick={googleLogin}>Continue with google</button></div>
  )
}

export default App