import { useLocation } from "react-router"; 
import Navbar from "../components/Navbar";

function ProductDetails() {
  const location = useLocation();
  const { title, description, image, price } = location.state;

  return (
   <>
     <Navbar/>
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl w-full flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          <img
            src={image}
            alt={title}
            className="w-full h-auto object-contain rounded-md max-h-[400px] mx-auto"
          />
        </div>

        <div className="flex-1 space-y-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{title}</h1>
          <p className="text-gray-600">{description}</p>
          <h3 className="text-xl font-semibold text-orange-600">Rs: {price}</h3>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition w-[100px] h-[50px] cursor-pointer">
            Buy Now
          </button>
        </div>
      </div>
    </div>
   </>
  );
}

export default ProductDetails;
