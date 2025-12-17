import React from 'react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { signup } from '../services/operations/auth';

export const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });

  const { name, email, password, role } = formData;

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);

    dispatch(signup(formData, navigate))

    setFormData({
      name: "",
      email: "",
      password: "",
      role: ""
    });
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-3.5rem)] bg-gray-900">
      <form
        onSubmit={handleOnSubmit}
        className="flex flex-col gap-6 w-full max-w-md bg-gray-800 p-8 rounded-xl shadow-lg"
      >
        <h2 className="text-2xl font-bold text-white text-center mb-4">
          Create Account
        </h2>

        {/* Name */}
        <label className="flex flex-col text-white">
          <span className="mb-1 font-medium">Name</span>
          <input
            required
            name="name"
            type="text"
            value={name}
            onChange={handleOnChange}
            placeholder="Enter your name"
            className="w-full rounded-lg bg-gray-700 p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
        </label>

        {/* Role */}
        <div className="text-white">
          <p className="mb-2 font-medium">Role</p>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="employee"
                checked={role === "employee"}
                onChange={handleOnChange}
                className="accent-yellow-400"
              />
              Employee
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value="admin"
                checked={role === "admin"}
                onChange={handleOnChange}
                className="accent-yellow-400"
              />
              Admin
            </label>
          </div>
        </div>

        {/* Email */}
        <label className="flex flex-col text-white">
          <span className="mb-1 font-medium">Email Address</span>
          <input
            required
            name="email"
            type="email"
            value={email}
            onChange={handleOnChange}
            placeholder="Enter email address"
            className="w-full rounded-lg bg-gray-700 p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
        </label>

        {/* Password */}
        <label className="flex flex-col text-white">
          <span className="mb-1 font-medium">Password</span>
          <input
            required
            name="password"
            type="password"
            value={password}
            onChange={handleOnChange}
            placeholder="Enter password"
            className="w-full rounded-lg bg-gray-700 p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          />
        </label>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-lg transition"
        >
          Create Account
        </button>
      </form>
    </div>
  );
};
