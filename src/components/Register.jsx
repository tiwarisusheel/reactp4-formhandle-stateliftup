import React, { useState } from "react";

const Register = ({setToggle, setUsers}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  
  const handleChange = (e) => {
    let {name, value} = e.target;
    setFormData({...formData, [name]: value})
  }

  const handleSubmit = (e)=>{
     e.preventDefault();
     setUsers((prev) => [...prev, formData]);
     setFormData({
      name: "",
      email: "",
      password: "",
     })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">
        <h1 className="mb-2 text-center text-3xl font-bold">
          Register
        </h1>
        <p className="mb-6 text-center text-gray-500">
          Create a new account.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Name
            </label>

            <input
              required
              value={formData.name}
              name="name"
              onChange={handleChange}
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Email
            </label>

            <input
              required
              value={formData.email}
              name="email"
              onChange={handleChange}
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Password
            </label>

            <input
              required
              value={formData.password}
              name="password"
              onChange={handleChange}
              type="password"
              placeholder="Create a password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* <div>
            <label className="mb-1 block text-sm font-medium">
              Confirm Password
            </label>

            <input
              required
              name="password"
              onChange={handleChange}
              type="password"
              placeholder="Confirm your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
            />
          </div> */}

          <button
            type="submit"
            className="w-full rounded-lg bg-black py-3 font-medium text-white hover:bg-gray-800 cursor-pointer"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <span 
          onClick={()=>{setToggle(prev => !prev)}}
          className="cursor-pointer font-medium text-black">
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;