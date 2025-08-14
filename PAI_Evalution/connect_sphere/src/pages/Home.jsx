import { useState,useEffect } from "react";
import axios from 'axios';
import UserList from "../components/UserList";

 function Home(){
  const [ users,setUsers] = useState([]);

  useEffect(()=>{
    axios.get('https://jsonplaceholder.typicode.com/posts')
    .then(res => setUsers(res.data))
    .catch(err => console.log(err));
  } ,[]);

  return (
    <div>
      <h2>All Users</h2>
      <UserList users={users} />
    </div>
  )
}
export default Home;