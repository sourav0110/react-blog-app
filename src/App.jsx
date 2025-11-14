import { useState, useEffect, use } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import authService from './appwrite/auth';
import {login, logout} from './store/authSlice.js';
import { Footer, Header } from './components/index.js';
import { Outlet } from 'react-router';



function App() {
 const [loading, setLoading] = useState(true);
 const dispatch = useDispatch();
 useEffect(() => {
    authService.getCurrentUser()
    .then((userData)=> {
      if (userData){
        dispatch(login({userData: userData}));
      }else{
        dispatch(logout());
      }
    })
    .finally(() => setLoading(false));
 }, []);

  return !loading ? (
    <>
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header />
        <main className='min-h-3/5' >
         <Outlet />

        </main>
        <Footer />
      </div>
    </div>
    </>

  ) : (<>

  </>);
}

export default App
