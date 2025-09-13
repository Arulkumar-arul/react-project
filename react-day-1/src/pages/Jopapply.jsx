import React from 'react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function JobApply() {
  const [data, setData] = useState([]);
   const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    axios.get("http://localhost:8083/application")
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);
  const deleteTask = (taskToDelete) => {
        const updatedTasks = data.filter(data => data !== taskToDelete);
        setData(updatedTasks);
    };


  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
  
    <div className='bg-gray-200'>
      <div>
      <h1 className='font-bold text-2xl m-3 p-3 text-center '>Application</h1>
      <table className='border-2' border={1}>
        <tr className='border-2 grid grid-cols-8 gap-4'>
          <th>Firstname</th>
          <th>Lastname</th>
          <th>Email</th>
          <th>Contact</th>
          <th>Gender</th>
          <th>Option</th>
          <th>About</th>
          <th>Statues</th>
        </tr>
        {data.map(post => (
         <tr className='border-2 grid grid-cols-8 gap-4' key={post.id}>
          <td className='border-1'>{post.firstName}</td>
          <td className='border-1'>{post.lastName}</td>
          <td className='border-1 text-xs text-justify min-w-5'>{post.email}</td>
          <td className='border-1'>{post.contact}</td>
          <td className='border-1'>{post.gender}</td>
          <td className='border-1'>{post.selectedOption}</td>
          <td className='border-1'>{post.about}</td>
          <td className='flex flex-1 gap-2'><button className='bg-blue-700 cursor-pointer text-white rounded-lg p-1 justify-center text-center hover:bg-red-400  '>Approved</button><button className='bg-yellow-400 cursor-pointer text-white rounded-lg p-1 justify-center text-center hover:bg-red-400  ' onClick={() => deleteTask(data)}>Rejected</button></td>
         </tr> 
        ))}
      </table>
      </div>
    </div>
  );
}

export default JobApply;
