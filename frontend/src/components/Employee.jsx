import React, { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { TaskTable } from "./TaskTable";

export const Employee = () => {
  const { user } = useSelector((state) => state.user);
  const [task, setTask] = useState(user?.task || []);
  const [filterStatus, setFilterStatus] = useState("all"); // active, completed, failed, all

  // Compute task counts dynamically
  const taskCounts = useMemo(() => {
    return {
      active: task.filter((t) => t.status?.toLowerCase() === "active").length,
      completed: task.filter((t) => t.status?.toLowerCase() === "completed").length,
      failed: task.filter((t) => t.status?.toLowerCase() === "failed").length,
      all: task.length,
    };
  }, [task]);

  const cards = [
    { id: 0, title: "All", color: "bg-blue-400", count: taskCounts.all },
    { id: 1, title: "Active", color: "bg-yellow-400", count: taskCounts.active },
    { id: 2, title: "Completed", color: "bg-green-500", count: taskCounts.completed },
    { id: 3, title: "Failed", color: "bg-red-500", count: taskCounts.failed },
  ];

  // Filter tasks based on selected status
  const filteredTasks = useMemo(() => {
    if (filterStatus === "all") return task;
    return task.filter((t) => t.status?.toLowerCase() === filterStatus);
  }, [task, filterStatus]);

  return (
    <div className="flex flex-col gap-16 m-8 sm:m-16">
      {/* Status Cards */}
      <div className="flex flex-wrap justify-center gap-6">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => setFilterStatus(card.title.toLowerCase())}
            className={`relative flex   items-center justify-center w-56  h-20 gap-5 rounded-2xl shadow-xl p-4 text-white font-semibold transform transition-all duration-300
              hover:scale-105 hover:shadow-2xl
              ${card.color} ${filterStatus === card.title.toLowerCase() ? "ring-4 ring-white/50" : ""}`}
          >
            <div className="text-2xl uppercase tracking-wide">{card.title}</div>
            <div className="text-lg font-bold mt-1 bg-white/20 px-4 py-1 rounded-full">
              {card.count}
            </div>
          </button>
        ))}
      </div>

      {/* Task Table */}
      <div className="w-full">
        <TaskTable taskList={filteredTasks} setTaskList={setTask} />
      </div>
    </div>
  );
};
