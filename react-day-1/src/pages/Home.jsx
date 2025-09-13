import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function User() {
    const user = useSelector(data => data.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

  return (
    
     <div className='flex min-h-screen bg-gray-100 w-200%'>
   <aside className=' w-64 bg-sky-300  flex flex-col justify-between p-6'>
     <div>
    <h2 className='font-semibold text-xl mb-8'>Welcome {user?.username}</h2>
    <nav className='space-y-4 ' >
      <a className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold'  href="/Home">Home</a>
      <a  className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold' target='connect' href="/Jobs">Find Job</a>
      <a  className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold' target='connect' href="#">Blog</a>
      <a  className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold' target='connect' href="#">Customer Care</a>
      <a  className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold' target='connect' href="#">Setting</a>
      
    </nav>
    </div>
    <div>
    <button className='w-full bg-red-700 cursor-pointer text-white rounded-lg px-4 py-2 justify-end text-center hover:bg-red-400' onClick={() => dispatch({ type: "LOGOUT" })}>Logout</button>
    </div>
      
   </aside>
  
   <main className='flex-1 p-6 w-full'>
    <div className='bg-fuchsia-500 flex-1 h-15 p-3 rounded'>
      <h1 className='text-white text-lg font-semibold'>Welcome  {user?.username}</h1>

    </div>
    <div className='flex-1 bg-blue-300 p-4 m-3 rounded text-center justify-center'>
      <h1 className='font-bold text-2xl p-3'>Find The Perfect Job For You</h1>
      <p className='p-3'>search your career opportunity through 12,800 jobs</p>
      <form className='flex gap-5 justify-center item-center'>
        <input className='border-2 gap-4 rounded-2xl' type="search" placeholder="Search" aria-label="Search" />
        <button className='bg-blue-800 p-2 rounded-2xl w-30 text-white hover:bg-pink-600' type="submit">Search</button>
      </form>
    </div>
    
      <div className='flex-1'>
        <h2 className='font-bold p-2'>Search By Category</h2>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5  gap-10'>
      <div className='bg-gray-400 rounded-4xl p-5 mb-6 w-40 '>
        <h1 className='font-semibold text-center p-3'>Business Development</h1>
        <p className=''>5 open positions</p>
        <button className='bg-blue-600 rounded w-full p-2 m-2' onClick={() => navigate(`/jobs`)} type='submit'>View More</button>
      </div>
      <div className='bg-gray-400 rounded-4xl p-5 mb-6 w-40 '>
        <h1 className='font-semibold text-center p-3'>Construction</h1>
        <p>5 open positions</p>
        <button className='bg-blue-600 rounded w-full p-2 m-2' onClick={() => navigate(`/jobs`)} type='submit'>View More</button>
      </div>
      <div className='bg-gray-400 rounded-4xl p-5 mb-6 '>
        <h1 className='font-semibold text-center p-3'>Customer Service</h1>
        <p>5 open positions</p>
        <button className='bg-blue-600 rounded w-full p-2 m-2' onClick={() => navigate(`/jobs`)} type='submit'>View More</button>
      </div>
      <div className='bg-gray-400 rounded-4xl p-5 mb-6 '>
        <h1 className='font-semibold text-center p-3'>Finance</h1>
        <p>5 open positions</p>
        <button className='bg-blue-600 rounded w-full p-2 m-2' onClick={() => navigate(`/jobs`)} type='submit'>View More</button>
      </div>
      <div className='bg-gray-400 rounded-4xl p-5 mb-6 '>
        <h1 className='font-semibold text-center p-3'>Developer</h1>
        <p>5 open positions</p>
        <button className='bg-blue-600 rounded w-full p-2 m-2' onClick={() => navigate(`/jobs`)} type='submit'>View More</button>
      </div>
    </div>
   </main>
 
   </div>
  )
}

export default User