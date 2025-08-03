import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import UserContext from '../contexts/UserContext';

function Login() {
  const [err, setErr] = useState('');
  const navigate = useNavigate();
  const { username, setUsername, password, setPassword } = useContext(UserContext);

  function handleSubmit(e) {
    e.preventDefault();
    if (username === "Jeevan" && password === "Neupane") {
      navigate('/products');
      setErr('');
    } else {
      setErr("Please enter valid username and password");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-md shadow-md w-full max-w-sm flex flex-col items-center h-[250px]"
      >
        <h2 className="text-2xl font-semibold text-center mb-4 text-gray-800 mt-3.5">
          Login
        </h2>
        <input
          type="text"
          placeholder="Username"
          className="w-[80%] mb-3 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          onChange={(e) => {
            setUsername(e.target.value);
            setErr('');
          }}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-[80%] mb-4 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          onChange={(e) => {
            setPassword(e.target.value);
            setErr('');
          }}
        />
        {err && (
          <p className="text-xs text-red-600 mb-2">
            {err}
          </p>
        )}
        <button
          type="submit"
          className="w-[30%] h-[36px] bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition duration-300 mt-3 "
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
