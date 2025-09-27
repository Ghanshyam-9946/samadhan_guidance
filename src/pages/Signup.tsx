import { NavLink } from "react-router-dom";

export const Signup = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded shadow-md w-96">
        <h1 className="text-2xl font-bold mb-4">Signup</h1>
        <input type="text" placeholder="Name" className="w-full mb-3 p-2 border rounded" />
        <input type="email" placeholder="Email" className="w-full mb-3 p-2 border rounded" />
        <input type="password" placeholder="Password" className="w-full mb-3 p-2 border rounded" />
        <button className="w-full bg-green-500 text-white py-2 rounded">Signup</button>
        
      </div>
    </div>
  );
};
export default Signup;
