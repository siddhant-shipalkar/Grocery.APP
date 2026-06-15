import React from 'react'
import { useAppcontext } from '../context/AppContext';

const Login = () => {

  const { setShowUserLogin,setUser } = useAppcontext();
  const [state, setState] = React.useState("login");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const onSubmitHandler = async (event)=>{
    event.preventDefault();
    setUser({
        email: "siddhant@shipalkar.dev",
        name : 'Siddhant Shipalkar'
    })
    setShowUserLogin(false);
  }

  return (
    <div 
      onClick={() => setShowUserLogin(false)} 
      className='fixed inset-0 z-30 flex items-center justify-center text-sm text-gray-600 bg-black/50'
    >

      <form onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()} 
        className="flex flex-col gap-4 p-8 py-12 w-80 sm:w-88 text-gray-500 rounded-lg shadow-xl border border-gray-200 bg-white"
      >

        <p className="text-2xl font-medium text-center">
          <span className="text-primary">User</span> {state === "login" ? "Login" : "Sign Up"}
        </p>

        {state === "register" && (
          <div className="w-full">
            <p>Name</p>
            <input 
              onChange={(e) => setName(e.target.value)} 
              value={name} 
              className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" 
              type="text" 
              required 
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input 
            onChange={(e) => setEmail(e.target.value)} 
            value={email} 
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" 
            type="email" 
            required 
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input 
            onChange={(e) => setPassword(e.target.value)} 
            value={password} 
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" 
            type="password" 
            required 
          />
        </div>

        {state === "register" ? (
          <p>
            Already have account? 
            <span 
              onClick={() => setState("login")} 
              className="text-primary cursor-pointer ml-1 hover:underline"
            >
              click here
            </span>
          </p>
        ) : (
          <p>
            Create an account? 
            <span 
              onClick={() => setState("register")} 
              className="text-primary cursor-pointer ml-1 hover:underline"
            >
              click here
            </span>
          </p>
        )}

        <button className="bg-primary hover:bg-primary-dull transition text-white w-full py-2 rounded-md">
          {state === "register" ? "Create Account" : "Login"}
        </button>

      </form>
    </div>
  )
}

export default Login