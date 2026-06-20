import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setUsers } from '../slice/userSlice';
import { useNavigate } from 'react-router-dom';

const Home = () => {
const [ formData , setFormData ] = useState({
    name:'',
    email :'' ,
    city :'',
}) 
const dispatch = useDispatch()
const navigate = useNavigate()


const handleChange = (e)=>{
     const {name , value} = e.target
     setFormData({...formData ,[name]:value })
}

const handleSubmit =(e)=>{
   e.preventDefault()
   dispatch(setUsers(formData))
   setFormData({
    name:'',
    email:'',
    city :''
   })
   alert("New user created...")
   setTimeout(()=>{
       navigate('/user')
   },2000)
}

  return (
    <div>
      <h1>create user </h1>
    
    <form onSubmit={handleSubmit}>
        {/* name  */}
        <label htmlFor="">name : </label>
        <input 
           type="text"
           name='name'
           value={formData.name}
           onChange={handleChange}
          /> <br /> <br />

         {/* email  */}
        <label htmlFor="">Email : </label>
        <input 
           type="email"
           name='email'
           value={formData.email}
           onChange={handleChange}
          /> <br /> <br />

         {/* city  */}
        <label htmlFor="">City : </label>
        <input 
           type="text"
           name='city'
           value={formData.city}
           onChange={handleChange}
          /> <br /> <br />

        <button type='submit'>submit</button>
    </form>
  
    </div>
  );
}

export default Home;
