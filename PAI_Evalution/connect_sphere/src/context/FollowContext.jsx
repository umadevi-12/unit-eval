import { createContext,useState } from "react";

export const FollowContent = createContext();

export function FollowProvider ({children}){
    const[following , setFollowing] = useState([])

    const followUser = (user) =>{
        setFollowing(prev => [...prev,user]);
    };
    const unfollowUser = (id) =>{
        setFollowing(prev => prev.filter(u => u.id !== id));
    };

    return (
        <FollowContent.Provider value={(following,followUser,unfollowUser)}>
            {children}
        </FollowContent.Provider>
    )
}