import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser } from '../slice/userSlice';

const Users = () => {
const user = useSelector((state)=> state.users.user)
const dispatch = useDispatch()
// console.log(user)

const handleClick=(index)=>{
    const is_confirm = window.confirm('Are you sure you want delete this user ?')
    if(is_confirm){
        dispatch(deleteUser(index))
    }
}
  return (
    <div>
      <h1>users lists</h1><hr />
      <div>
        {user.map((item , i)=>(
            <p key={i}>
                <p> name : {item.name}</p>
                <p> email : {item.email}</p>
                <p>city : {item.city}</p>
                <button onClick={()=>handleClick(i)}>delete</button>
                 <hr />
            </p>
        ))}
      </div>
    </div>
  );
}

export default Users;


