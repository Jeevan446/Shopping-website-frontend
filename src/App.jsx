import UserProvider from "./contexts/UserProvider";
import { Route ,Routes } from "react-router";
import Login from "./pages/login";
import Products from "./pages/Products";
import Productdetails from "./pages/ProductDetails";
import About from "./pages/About";
function App(){
  return(
   <UserProvider>
   <Routes>
    <Route path="/" element={<Login/>}></Route>
    <Route path="/products" element={<Products/>}></Route>
    <Route path="/productdetails" element={<Productdetails/>}></Route>
    <Route path="/about" element={<About/>}></Route>
   </Routes>
    </UserProvider>
  )
}
export default App;