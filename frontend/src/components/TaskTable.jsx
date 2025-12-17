import React from "react";
import { useDispatch } from "react-redux";
import { updateTask } from "../redux/slices/taskSlice";
import { updateTasks } from "../services/operations/task";

export const TaskTable = ({ taskList, setTaskList }) => {
    const dispatch = useDispatch();
    
  if (!taskList || taskList.length === 0) {
    return (
      <div className="bg-richblack-900 p-6 rounded-xl shadow-lg text-center text-gray-400">
        No tasks assigned yet.
      </div>
    );
  }

  // Optional: handle status change for a task
  const handleStatusChange = (taskId, newStatus) => {
  // Update UI instantly (optimistic update)
  const updatedTasks = taskList.map((task) =>
    task._id === taskId ? { ...task, status: newStatus } : task
  );
  setTaskList(updatedTasks);

  // Dispatch API call to update in backend
  dispatch(updateTasks(newStatus, taskId));
  console.log(taskId)
};


  return (
    <div className="bg-richblack-900 p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold text-yellow-50 mb-6 text-center">
        Your Tasks
      </h2>

      <div className="flex flex-col gap-4">
        {taskList.map((task) => (
          <div
            key={task._id}
            className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-800 hover:bg-gray-700 transition p-4 rounded-lg shadow-md"
          >
            {/* Left side: Task info */}
            <div className="flex flex-col gap-1 text-white w-full md:w-2/3">
              <h3 className="text-lg font-bold">{task.title}</h3>
              <p className="text-sm text-gray-300">{task.description}</p>
              <div className="text-xs text-gray-400 mt-1">
                Assigned: {new Date(task.createdAt).toLocaleDateString()}
                {task.dueDate && (
                  <> | Due: {new Date(task.dueDate).toLocaleDateString()}</>
                )}
              </div>
            </div>

            {/* Right side: Status and actions */}
            <div className="flex gap-2 mt-2 md:mt-0 items-center">
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  task.status === "active"
                    ? "bg-yellow-400 text-black"
                    : task.status === "completed"
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white"
                }`}
              >
                {task.status}
              </span>

              {/* Optional buttons to change status */}
              <div className="flex gap-1">
                {task.status !== "active" && (
                  <button
                    onClick={() => handleStatusChange(task._id, "active")}
                    className="bg-yellow-400 text-black px-2 py-1 rounded text-xs hover:bg-yellow-300"
                  >
                    Active
                  </button>
                )}
                {task.status !== "completed" && (
                  <button
                    onClick={() => handleStatusChange(task._id, "completed")}
                    className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-400"
                  >
                    Completed
                  </button>
                )}
                {task.status !== "failed" && (
                  <button
                    onClick={() => handleStatusChange(task._id, "failed")}
                    className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-400"
                  >
                    Failed
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
