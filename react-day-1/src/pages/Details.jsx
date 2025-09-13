import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, BriefcaseBusiness, IndianRupee } from "lucide-react";
import { useNavigate } from 'react-router-dom';

function Details() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8082/products/${id}`)
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [id]);

  return (
    <div className='bg-gray-400'>
      <div className='border-2 w-60 bg-white rounded shadow-red-400 m-4 p-4'>
        <img className='rounded w-20 object-cover ' src="https://plus.unsplash.com/premium_photo-1668902224245-0f09f90a7a15?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="image" />
        <h1 className='text-md md:text-lg font-semibold mb-2 m-3'>{data?.title}</h1>
        <h2 className=' font-semibold text-lg m-2 p-3'>{data?.company}</h2>
        <h4 className='flex gap-4 items-center'><MapPin size={15} />{data?.location}</h4>
        <h4 className='flex gap-4 items-center'><BriefcaseBusiness size={15} />{data?.experience}</h4>
        <h4 className='flex gap-4 items-center'><IndianRupee size={15} />{data?.salary}</h4>
        <h4 className=' m-2 text-sm'>{data?.description}</h4>
      </div>
      <div className='border-2 w-70 bg-white rounded shadow-red-400 m-4 p-4'>
        <h1 className='font-bold text-2xl text-center'>Job Details</h1>
        <h2>POST: {data?.title} Developer</h2>
        <h3>Required Skills:</h3>
          <ul className="list-disc list-inside p-3">
            <li>Good Communicetion Skill</li>
            <li>problem-solving skills</li>
            <li>Knowledge of Back-end</li>
            <li>Good decision-making skills</li>
            <li>Great attention to details</li>
          </ul>
        </div>
        <div className='border-2 w-100% bg-white rounded shadow-red-400 m-4 p-4'>
        <h3 className=' font-semibold text-lg m-2 p-3'>description</h3>
        <p className=' indent-6 text-justify'>SQLAlchemy: A powerful and flexible Object Relational Mapper (ORM) for interacting with databases, allowing Python objects to map to database tables.
          Celery: A distributed task queue for processing asynchronous tasks, useful for offloading long-running operations from the main application thread.
          Redis: An in-memory data structure store used as a database, cache, and message broker, often employed for caching and real-time features.
          Docker and Kubernetes: Containerization and orchestration tools for packaging, deploying, and managing backend applications in a scalable and consistent manner.</p>
        
      </div>
      <div className='place-items-center place-content-center'>
        <button onClick={() => navigate(`/Application`)} className='w-60 bg-blue-700 cursor-pointer text-white rounded-lg px-4 py-2 justify-center text-center hover:bg-red-400'>Apply Now</button>
      </div>
    </div>
  );
}

export default Details;
