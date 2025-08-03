import { useState } from "react";
import UserContext from "./UserContext";
function UserProvider({children}){
    const [username, setUsername] = useState('');
    const[password,setPassword]=useState('')
    return(
        <UserContext.Provider value={{username,setUsername,password,setPassword}}>
{children}
        </UserContext.Provider>
    )
}
export default UserProvider;