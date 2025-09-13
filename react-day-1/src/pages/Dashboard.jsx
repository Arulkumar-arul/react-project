import React from 'react'
import { useDispatch, useSelector } from 'react-redux';




function Dashboard() {
  const user = useSelector(data => data.user);
  const dispatch = useDispatch();
  return (
  <div className='flex min-h-screen bg-gray-100'>
    
     <aside className=' w-64 bg-violet-800 text-white flex flex-col justify-between p-6'>
     <div>
    <h2 className='font-semibold text-xl mb-8'>Welcome {user?.username}</h2>
    <nav className='space-y-4 ' >
      <a className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold' href="#">Dasboard</a>
      <a  className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold' href="#">Search Job</a>
      <a  className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold' href="/Jopapply">Application</a>
      <a  className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold' href="/Forms">New Post</a>
      <a  className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold' href="#">message</a>
      <a  className='block  hover:bg-fuchsia-500 hover:rounded hover:p-3 hover:font-bold' href="#">News</a>
    </nav>
    </div>
    <div>
    <button className='w-full bg-red-700 cursor-pointer text-white rounded-lg px-4 py-2 justify-end text-center hover:bg-red-400' onClick={() => dispatch({ type: "LOGOUT" })}>Logout</button>
    </div>
   </aside>
   <main className='flex-1 p-6'>
    <div className='bg-violet-700 flex-1 h-15 p-3'>
      <h3 className='text-white text-lg font-semibold'>Welcome{user?.username}</h3>
    </div>
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-6 gap-6'>
      <div className='bg-purple-600 rounded-4xl p-5 ml-6 text-white'>
        <h3 className='font-semibold text-center'>Interviews Schedule</h3>
        <p className='text-right font-bold p-4'>120</p>
      </div>
      <div className='bg-teal-300 rounded-4xl p-5 ml-6 text-white'>
        <h3 className='font-semibold text-center'>Application sent</h3>
        <p className='text-right font-bold p-4'>100</p>
      </div>
      <div className='bg-sky-600 rounded-4xl p-5 ml-6 text-white'>
        <h3 className='font-semibold text-center'>Profile Viewed</h3>
        <p className='text-right font-bold p-4'>50,555</p>
      </div>
      <div className='bg-lime-400 rounded-4xl p-5 ml-6 text-white'>
        <h3 className='font-semibold text-center'>Unread Message</h3>
        <p className='text-right font-bold p-4'>95</p>
      </div>
    </div>
    <div>
      <h2 className='font-bold text-xl mb-6 p-4'>Features Companies</h2>
    </div>
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-70'>
      <div className='static p-3 bg-white w-80 '>
        <h2 className='font-bold p-2'>Database Programmer</h2>
        <p className='p-2 text-purple-500'>$15,000-$25,000</p>
        <p className='w-70 indent-6 text-justify'>A pioneer in the Indian online job market, it offers a wide range of opportunities and services like resume writing and job alerts. </p>
        <button className='bg-blue-600 rounded w-full p-2 m-2 text-white' type='submit'><a href="/Jopapply">View More</a></button>
        <div className='absolute right-200 top-90'>
        <img src="https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='rounded w-20 object-cover' alt="log1.jpg" />
        </div>
      </div>
      <div className='static p-3 bg-white w-80 p-3 '>
        <h2 className='font-bold p-2'>Fornt End</h2>
        <p className='p-2 text-purple-500'>$15,000-$25,000</p>
        <p className='w-70 indent-6 text-justify'>A pioneer in the Indian online job market, it offers a wide range of opportunities and services like resume writing and job alerts. </p>
        <button className='bg-blue-600 rounded w-full p-2 m-2 text-white' type='submit'><a href="/Jopapply">View More</a></button>
        <div className='absolute right-110 top-90'>
        <img src="https://images.unsplash.com/photo-1562783912-21ad31ee2a83?q=80&w=948&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='rounded w-20 object-cover' alt="log1.jpg" />
        </div>
      </div>
      <div className='static p-3 bg-white w-80 p-3 '>
        <h2 className='font-bold p-2'>Fornt End</h2>
        <p className='p-2 text-purple-500'>$15,000-$25,000</p>
        <p className='w-70 indent-6 text-justify'>A pioneer in the Indian online job market, it offers a wide range of opportunities and services like resume writing and job alerts. </p>
        <button className='bg-blue-600 rounded w-full p-2 m-2 text-white' type='submit'><a href="/Jopapply">View More</a></button>
        <div className='absolute right-30 top-85'>
        <img src="https://plus.unsplash.com/premium_photo-1686339650733-e9bfe07a412f?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='rounded w-20 object-cover' alt="log1.jpg" />
        </div>
      </div>
    </div>
   </main>
   </div>
 )
}

export default Dashboard