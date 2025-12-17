import React from "react";
import { apiConnector } from "../utils/apiConnector";
import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllEmployees } from "../services/operations/task";

export const EmployeeTable = () => {
    const dispatch = useDispatch();
    const {employees} = useSelector((state) => state.user)


      useEffect(() => {
        dispatch(getAllEmployees())
      },[])


  return (
    <div className="w-full max-w-lg bg-richblack-900 rounded-xl shadow-2xl p-6">
      <h2 className="text-2xl font-bold text-yellow-400 mb-6 text-center">Employee Task Status</h2>

      {/* Header */}
      <div className="grid grid-cols-4 gap-4 p-3 font-semibold bg-gray-800 text-white rounded-t-lg">
        <div>Name</div>
        <div className="text-orange-400 text-center">Active</div>
        <div className="text-green-400 text-center">Completed</div>
        <div className="text-red-400 text-center">Failed</div>
      </div>

      {/* Data */}
      {employees.map((e, i) => {
        const activeCount = e.task.filter(t => t.status === "active").length;
        const completedCount = e.task.filter(t => t.status === "completed").length;
        const failedCount = e.task.filter(t => t.status === "failed").length;

        return (
          <div
            key={i}
            className="grid grid-cols-4 gap-4 p-3 border-b border-gray-700 hover:bg-gray-800 transition-all text-white"
          >
            <div>{e.name}</div>
            <div className="text-orange-400 font-medium text-center">{activeCount}</div>
            <div className="text-green-400 font-medium text-center">{completedCount}</div>
            <div className="text-red-400 font-medium text-center">{failedCount}</div>
          </div>
        );
      })}

      {employees.length === 0 && (
        <div className="text-gray-400 text-center mt-4">
          No employees yet. Assign tasks to create one.
        </div>
      )}
    </div>
  );
};
