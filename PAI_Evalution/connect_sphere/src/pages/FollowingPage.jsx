import { useContext } from "react";
import { FollowContent } from "../context/FollowContext";
import UserCard from "../components/UserCard";

export default function FollowingPage(){
    const {following} = useContext(FollowContent);
    return(
        <div>
            <h2>Following</h2>
            <div className="userlist">
                {following.map(user => <UserCard key = {user.id} user = {user}/>)}
            </div>
        </div>
    )
}