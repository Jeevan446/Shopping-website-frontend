import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center justify-center w-full text-center gap-4 mt-10">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to <span className="text-indigo-600">ShopSphere</span>!</h1>
        <p className="max-w-2xl text-lg text-gray-600 leading-relaxed">
          Your ultimate destination for trendy finds and everyday essentials! We believe shopping should be easy, fun,
          and full of surprises. That’s why we’ve created a space where quality meets affordability, and style meets
          convenience.
        </p>
        <p className="max-w-2xl text-lg text-gray-600 leading-relaxed">
          Whether you're hunting for the latest fashion, home upgrades, beauty essentials, or tech gadgets, we’ve got
          something for everyone. With carefully curated collections and a seamless shopping experience, we make sure
          you get what you love – fast.
        </p>
        <p className="max-w-2xl text-lg text-gray-600 leading-relaxed italic">
          Our mission? To bring a smile to your face with every delivery.
        </p>
        <p className="text-xl text-indigo-700 font-semibold">Start exploring. Stay inspired. Happy shopping!</p>
        <div className="mt-6">
          <img
            src="https://img.freepik.com/free-vector/shopping-concept-illustration_114360-1083.jpg"
            alt="shopping illustration"
            className="w-[90vw] max-w-md rounded-xl shadow-md"
          />
        </div>
      </div>
    </>
  );
}

export default About;
