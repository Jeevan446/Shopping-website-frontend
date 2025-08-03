import { useEffect,useState } from "react"
import Card from "../components/Card";
import Navbar from "../components/Navbar";
function Products(){
const [apiData,setApiData]=useState([]);
useEffect(()=>{
fetchApi();
},[])

async function fetchApi(){
try{
    const response=await fetch('https://fakestoreapi.com/products');
    const data=await response.json();  
    setApiData(data);
    console.log(data)
}catch(err){
    console.log("Error while fetching data",err);
}

}
    return (
     <>
            <Navbar/>
            
    <div className=" w-full flex justify-center">
           <div className=" flex flex-wrap w-[80%]  mt-25 gap-5 justify-center" >
       {
        apiData.map((product)=>(
          <Card title={product.title} description={product.description} image={product.image} price={product.price} rating={product.rating}/>  
        ))
       }
       </div>
    </div>
     </>
    )
}
export default Products