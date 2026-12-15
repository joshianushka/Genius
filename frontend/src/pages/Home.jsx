//import React from 'react'
import { auth, googleProvider } from '../../utils/firebase.js';
import { signInWithPopup } from 'firebase/auth';
import api from '../../utils/axios.js';
import { FcGoogle } from "react-icons/fc";

export default function Home() {

    const handleGoogleLogin = async (token) => {
    try{
      const {data}=await api.post("api/auth/login",{token})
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
    <div className='h-screen flex bg-[#0d0f14] text-white overflow-hidden'>
      <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm'>
        <div className='w-[340px] bg-[#13151c] border border-white/[0.08] rounded-2xl p-7 flex flex-col gap-5'>
          <h2 className='text-[17px] font-semibold text-slate-100 tracking-tight'>WELCOME TO GENIUS AI</h2>
          <p className='text-[13px] text-slate-500'>please login to continue using the app</p>
        </div>
        <button><FcGoogle /></button>
      </div>
    </div>
  )
}
