import React from 'react'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { MapPin, BriefcaseBusiness, IndianRupee, Eye } from "lucide-react";
import { useNavigate } from 'react-router-dom';


function Jobs() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState([true]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:8082/products").then((response) => {
            setData(response.data); setLoading(false);
        })
        .catch((err) => {
            setError(err.message); setLoading(false);
        });
    },[]);
  return (
    <div className='bg-linear-to-r/srgb from-indigo-500 to-teal-400'>
        <h1 className='font-bold text-2xl text-center p-3 m-3'>Job Posted</h1>
    <div  className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gab-4'>
            {data.map((post => (
               
               <div key={post.id} className='bg-gray-200 shadow rounded-md p-4 flex flex-col m-3'>
               <h4 className='text-md md:text-lg font-semibold mb-2 text-center'>{post.title}</h4>
               <h5 className=' font-semibold text-lg m-3 p-3'>{post.company}</h5>
               <h5 className='  text-lg flex gap-4 w-30 items-center'><MapPin size={15} />{post.location}</h5>
               <h5 className='  text-lg flex gap-4 items-center'><BriefcaseBusiness size={15} />{post.experience}</h5>
               <h5 className='  text-lg flex gap-4 items-center '><IndianRupee size={15} />{post.salary}</h5>
               <h5 className=' m-2 text-sm'>{post.description}</h5>
               <div className='place-items-center items-center justify-center text-center'>
               <button onClick={() => navigate(`/products/${post.id}`)} className='w-full bg-blue-700 cursor-pointer text-white rounded-lg px-4 py-2 justify-center text-center hover:bg-red-400 flex gap-2 '><Eye />View More</button>
               </div>
               </div>
            )))}
          
    </div>
    </div>
  );
}

export default Jobs