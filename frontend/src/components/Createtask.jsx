import React, { useEffect, useState } from 'react';
import { apiConnector } from '../utils/apiConnector';
import { useDispatch, useSelector } from 'react-redux';

import { createTask, getAllEmployees } from '../services/operations/task';


export const Createtask = () => {
  const dispatch = useDispatch();
  const {employees} = useSelector((state) => state.user)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignTo: "",
    dueDate: ""
  });

  
  useEffect(() => {
    dispatch(getAllEmployees())
  },[])

  const { title, description, assignTo, dueDate } = formData;

  const handleOnChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();
    console.log(formData);

    dispatch(createTask(formData))
    setFormData({ title: "", description: "", assignTo: "", dueDate: "" });
  };

  return (
    <div className='flex justify-center items-start min-h-[calc(100vh-3.5rem)] bg-gradient-to-br from-gray-900 to-black p-6'>
      <form 
        onSubmit={handleOnSubmit} 
        className='flex flex-col gap-6 w-full max-w-md bg-richblack-900 p-8 rounded-xl shadow-2xl border border-gray-700'
      >
        <h1 className='text-3xl font-bold text-yellow-400 text-center mb-6'>Create Task</h1>

        <label className='flex flex-col text-white'>
          Title
          <input
            required
            name='title'
            type='text'
            value={title}
            onChange={handleOnChange}
            placeholder='Task Title'
            className='mt-2 p-3 rounded-lg bg-richblack-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all'
          />
        </label>

        <label className='flex flex-col text-white'>
          Description
          <input
            required
            name='description'
            type='text'
            value={description}
            onChange={handleOnChange}
            placeholder='Enter description'
            className='mt-2 p-3 rounded-lg bg-richblack-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all'
          />
        </label>

       <label className='flex flex-col text-white'>
  Assign To
  <select
    required
    name='assignTo'
    value={assignTo}
    onChange={handleOnChange}
    className='mt-2 p-3 rounded-lg bg-richblack-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all'
  >
    <option value="">Select Employee</option>
    {employees.map((e) => (
      <option key={e._id} value={e._id}>
        {e.name}
      </option>
    ))}
  </select>
</label>


        <label className='flex flex-col text-white'>
          Due Date
          <input
            required
            name='dueDate'
            type='date'
            value={dueDate}
            onChange={handleOnChange}
            className='mt-2 p-3 rounded-lg bg-richblack-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all'
          />
        </label>

        <button
          type="submit"
          className='mt-6 py-3 px-6 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition-all shadow-md'
        >
          Create Task
        </button>
      </form>
    </div>
  );
};
