import { Link } from "react-router"
import { useContext } from "react";
import { useNavigate } from "react-router";
import UserContext from '../contexts/UserContext' 
function Navbar(){
    const navigate=useNavigate();
    const { username,setUsername,password, setPassword } = useContext(UserContext);
function logouthandle(){
setUsername('');
setPassword('');
navigate('/')
}
return(
    <div className="w-full h-[60px] bg-amber-700 text-white flex  items-center justify-between" >
<h1 className=" text-2xl ml-5">Shop Sphere</h1>
<div className=" flex gap-5">
    <Link to='/products' className=" hover:text-yellow-300 transition">Home</Link>
    <Link to='/about' className=" hover:text-yellow-300 transition">About</Link>
    <button className=" mr-5 cursor-pointer  hover:text-yellow-300 transition" onClick={logouthandle}>Logout</button>
</div>
    </div>
)
}
export default Navbar