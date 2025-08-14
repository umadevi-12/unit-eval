import { useParams } from "react-router-dom";
import { useState,useEffect } from "react";
import axios from "axios";
import UserCard from "../components/UserCard";
import UserList from "../components/UserList";

export default function UserDetail(){
    const{userId} = useParams();
    const [user,setUser] = useState([]);
    const [posts , setPosts] = useState([]);
    

    useEffect(()=>{
        axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`)
        .then(res => setUser(res.data))
        .catch(err => console.log(err))

        axios.get(`https://jsonplaceholder.typicode.com/posts? userId = ${userId}`)
        .then(res => setPosts(res.data))
        .catch(err => console.log(err));

    }, [userId])

    return(
        <div>
            <h2>{user.name}</h2>
            <p>Email : {user.email}</p>
            <p>Company : {user.company?.name}</p>
            <p>Phone: {user.phone}</p>
            <p>Address : {user.address?.street}</p>
            <h3>Posts</h3>
            <ul>
                {posts.map(post => <li key = {post.id}>{post.title}</li>)}
            </ul>
        </div>
    );
}