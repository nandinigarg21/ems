import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../services/operations/auth';

export const Login = () => {
    const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const { name, email, password } = formData;

  const handleOnChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value
    }));
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    dispatch(login(formData, navigate))


    setFormData({
      name: "",
      email: "",
      password: ""
    });
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-3.5rem)] bg-gradient-to-br from-gray-900 to-gray-800">
      <form
        onSubmit={handleOnSubmit}
        className="flex flex-col gap-6 w-full max-w-md bg-gray-800 p-10 rounded-2xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-yellow-400 text-center mb-6">
          Sign In
        </h2>

        {/* Email */}
        <label className="flex flex-col text-white">
          <span className="mb-2 font-semibold">Email Address</span>
          <input
            required
            name="email"
            type="email"
            value={email}
            onChange={handleOnChange}
            placeholder="Enter email address"
            className="w-full rounded-xl bg-gray-700 p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-1 transition"
          />
        </label>

        {/* Password */}
        <label className="flex flex-col text-white">
          <span className="mb-2 font-semibold">Password</span>
          <input
            required
            name="password"
            type="password"
            value={password}
            onChange={handleOnChange}
            placeholder="Enter password"
            className="w-full rounded-xl bg-gray-700 p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-1 transition"
          />
        </label>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-6 w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-xl shadow-md transition transform hover:scale-105"
        >
          Sign In
        </button>
      </form>
    </div>
  );
};
