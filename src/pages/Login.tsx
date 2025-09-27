import { Link } from "react-router-dom";

export const Login = () => {

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded shadow-md w-96">
        <h1 className="text-2xl font-bold mb-4">Login</h1>
        <input type="text" placeholder="Email" className="w-full mb-3 p-2 border rounded" />
        <input type="password" placeholder="Password" className="w-full mb-3 p-2 border rounded" />
        <button className="w-full bg-blue-500 text-white py-2 rounded">Login</button>
         <p>Don't have a account? <Link to = "/Signup" >Sign up</Link></p>
      </div>
    </div>
  );
};
// export default Login;
