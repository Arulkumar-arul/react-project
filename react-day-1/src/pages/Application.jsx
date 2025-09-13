import React from 'react'
import {  useState } from "react";
import axios from 'axios';


function Application() {
     const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [contact, setContact] = useState("");
    const [gender, setGender] = useState("male");
     const [resume, setResume] = useState("");
    const [selectedOption, setSelectedOption] = useState("");
    const [about, setAbout] = useState("");
    const [responsemessage, setResponemessage] = useState("");
    const handlesubmit = (e) =>{
            e.preventDefault();
            const newPost ={firstName,lastName,email,contact,gender,selectedOption,resume,about};
        
        axios.post("http://localhost:8083/application",newPost).then((responsemessage) => {
            setResponemessage("Post Created Successfully!!!..");
        })
        .catch((err) => {
            setResponemessage("Not Post job ??");
        });
    };
 const handleReset = () => {
        // Reset all state variables here
        setFirstName("");
        setLastName("");
        setEmail("");
        setContact("");
        setGender("male");
        setResume("");
        setSelectedOption("");
        setAbout("");
    };

    return (
     <div className="border 1xl bg-cyan-200">
        <h1 className='font-bold text-2xl text-center m-4'>Application Forms</h1>
         <fieldset className=' place-items-center'>
            <form onSubmit={handlesubmit}  className=' place-items-center'>
            <div className=' gap-5'>
              <div className='grid lg:grid-cols-1 gap-5' >
                <label  className=' p-2  font-bold text-xl' > First Name*</label>
                <input   className=' border-2 rounded  p-2 '  type="text" value={firstName}  onChange={(e) =>   setFirstName(e.target.value) }   placeholder="Enter First Name" required   />
                <label className=' p-2 font-bold text-xl' >Last Name*</label>
                <input  className=' border-2 rounded  p-2 ' type="text" name="lastname"  id="lastname"  value={lastName}   onChange={(e) =>  setLastName(e.target.value) }  placeholder="Enter Last Name" required />
             </div>
             <div className='grid lg:grid-cols-1 gap-5'>
                <label className=' p-2  font-bold text-xl' >Enter Email* </label>
                <input  className=' border-2 rounded  p-2 ' type="email" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" required />
                <label className=' p-2 font-bold text-xl' >Contact*</label>
                <input  className=' border-2 rounded  p-2 ' type="tel" name="contact" id="contact" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Enter Mobile number" required />
             </div>
             <div className='p-2 m-3'>
                 <label className='ml-5  font-bold text-xl' >Gender*</label>
                 <input type="radio" name="gender" value="male"  id="male"  checked={gender === "male"}  onChange={(e) =>  setGender(e.target.value)} />
                 Male <input type="radio" name="gender" value="female" id="female" checked={gender === "female"} onChange={(e) =>setGender(e.target.value)}/>
                 Female <input type="radio" name="gender" value="other" id="other" checked={gender === "other"} onChange={(e) =>setGender(e.target.value)}/>other
               
             </div>
               <div className='grid lg:grid-cols-1 gap-5'>
                  <label className=' p-2  font-bold text-xl' >Upload Resume*</label>
                <input  className=' border-2 rounded  p-2 ' type="file" name="file" id="file" onChange={(e) =>setResume(e.target.files[0])} placeholder="Enter Upload File" required />
               </div>
                <div className='grid lg:grid-cols-1 gap-2'>
                   <label className=' p-2  font-bold text-xl gap-3'>Select your choice</label>
                  <select  className=' border-2 rounded  p-2 ' name="select" id="select" onChange={(e) => setSelectedOption(e.target.value)}>
                    <option  disabled value={selectedOption === ""}>Select your Ans </option>
                        <optgroup className='border-2 rounded' label="Beginers">
                            <option value="1">HTML</option>
                            <option value="2">CSS</option>
                            <option value="3">JavaScript </option>
                        </optgroup>
                        <optgroup label="Advance">
                            <option value="4">React</option>
                            <option value="5">Node</option>
                            <option value="6">Express</option>
                            <option value="t">MongoDB</option>
                        </optgroup>
                    </select>
                    <label className=' p-2  font-bold text-xl' >About</label>
                    <textarea  className=' border-2 rounded  p-2  h-9' name="about" id="about" cols="30" rows="10" onChange={(e) => setAbout(e.target.value)} placeholder="About your self" required></textarea>  
                </div>   
                 <div className='flex flex-warp gap-4'>
                    <div className='grid lg:grid-cols-2 gap-2'>
                         <div className='place-items-center place-content-center'>
                         <button type='reset' onClick={() => handleReset()} className='w-60 m-3 bg-blue-700 cursor-pointer text-white rounded-lg px-4 py-2 justify-center text-center hover:bg-red-400'>Reset</button>
                     </div> 
                     <div className='place-items-center place-content-center'>
                        <button type='submit' className='w-60 bg-blue-700 cursor-pointer text-white rounded-lg px-4 py-2 justify-center text-center hover:bg-red-400'>Submit</button>
                     </div>
                     </div>
                    </div>
                </div>
            </form>
        </fieldset>
         {responsemessage && <p>{responsemessage}</p> };
        </div>
    );
}

export default Application