import { useEffect } from 'react';
import getCurrentUser from './features/getCurrentUser.js';
import Home from './pages/Home.jsx';

function App() {
  useEffect(()=>{
    const getUser=async()=>{
      await getCurrentUser();
    }
    getUser();
  },[])

  return (
   <>
   <Home/>
   </>
  )
}

export default App