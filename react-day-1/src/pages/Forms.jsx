import React from 'react'
import { useState } from 'react'
import axios from 'axios';

function Forms() {
        
        const [title, setTitle] = useState("");
        const [company, setCompany] = useState("");
        const [location, setLocation] = useState("");
        const [experience, setExperience] = useState("");
        const [salary, setSalary] = useState("");
        const [description, setDescription] = useState("");
        const [responsemessage, setResponemessage] = useState("");
   
        const handlesubmit = (e) =>{
            e.preventDefault();
            const newPost ={title,company,location,experience,salary,description};
        
        axios.post("http://localhost:8082/products",newPost).then((responsemessage) => {
            setResponemessage("Post Created Successfully!!!..");
        })
        .catch((err) => {
            setResponemessage("Not Post job ??");
        });
     };
  return (
    <div className='bg-linear-to-t from-sky-500 to-indigo-500  text-center text-white '>
        <h2 className='font-bold text-3xl text-center'>Create New Post</h2>
        <form onSubmit={handlesubmit} className=' place-items-center'>
        <div className='flex flex-wrap'>
          <div className='grid lg:grid-cols-2 gap-5  '>
            <label className=' p-2 m-3 font-bold text-xl'>Title</label>
            <input className=' border-2 rounded  p-2 m-3'type="text" placeholder='Job Title' value={title} onChange={(e) => setTitle(e.target.value)} required />
            <label className='  p-2 m-3 font-bold text-xl'>Company Name</label>
            <input className='  border-2 rounded  p-2 m-3'type="text" placeholder='company' value={company} onChange={(e) => setCompany(e.target.value)} required />
           </div>
           <div className='grid lg:grid-cols-2  gap-5 '>
            <label className=' p-2 m-3 font-bold text-xl'>Location</label>
            <input className='  border-2 rounded  p-2 m-3'type="text" placeholder='location' value={location} onChange={(e) => setLocation(e.target.value)} required />
            <label className=' p-2 m-3 font-bold text-xl'>Experience</label>
            <input className='  border-2 rounded  p-2 m-3'type="text" placeholder='experience' value={experience} onChange={(e) => setExperience(e.target.value)} required  />
          </div>
         
           <div className='grid lg:grid-cols-2 gap-5'>
              <label className='p-2 m-3 font-bold text-xl'>Salary</label>
              <input className=' border-2 rounded  p-2 m-3'type="text" placeholder='salary' value={salary} onChange={(e) => setSalary(e.target.value)} required />
              <label className='p-2 m-3 font-bold text-xl inline-block'>Job Description</label>
              <textarea name="text" className=' flex border-2 rounded text-center m-3' placeholder='job description' value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
             </div>
          </div>
            <button type='submit'className='border-2 rounded font-bold bg-fuchsia-500 hover:bg-purple-700 p-3 m-3' >Create Post</button>
        </form>
       {responsemessage && <p>{responsemessage}</p> };
    </div>
   
  )
}

export default Forms