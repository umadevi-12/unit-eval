function UserCard({user}){
    return (
     <div style={{border : '2px solid black',padding:'10px', margin:'10px'}}>
        <h2>{user.name}</h2>
        <p><strong>UserName:</strong>{user.username}</p>
        <p><strong>Email: </strong>{user.email}</p>
        <p><strong>Phone :</strong>{user.phone}</p>
        <p><strong>Address:</strong>{user.address}</p>
        

     </div>
    )
}
export default UserCard;