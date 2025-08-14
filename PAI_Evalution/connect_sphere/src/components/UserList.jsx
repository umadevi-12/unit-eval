import UserCard from "./UserCard";
 function UserList({users}){
    return (
        <div style={{border:'2px solid black ',padding:'10px', display:'grid',gap:'10px' }}>
            {users.map((user) =>(
                <UserCard key = {user.id} user = {user}/>
            ))}
            
            </div>
    );
}
export default UserList;