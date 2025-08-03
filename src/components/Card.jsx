import { FaStar } from "react-icons/fa6";
import { Link } from "react-router";

function Card({ title, description, image, price, rating }) {
  const safeRating = Math.max(0, Math.min(5, Number(rating.rate) || 0));
  const rounded = Math.round(safeRating);

  return (
  <Link to='/productdetails' state={{title,description,image,price,rating}}>
      <div className="w-[210px] h-[310px] shadow-md cursor-pointer flex items-center flex-col hover:duration-500 ">
      <img src={image} className="h-[40%]" alt={title} />
      <div className="h-[17%] w-[90%] line-clamp-2 mt-5">{title}</div>
      <div className="text-orange-500 font-sans text-xl self-start ml-4">Rs: {price}</div>
      <div className="flex text-yellow-500 mt-3 text-xl">
        {[...Array(rounded)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>
      <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition w-[60px] h-[30px] cursor-pointer mt-2">
            Buy Now
          </button>
    </div>
  </Link>
  );
}

export default Card;
