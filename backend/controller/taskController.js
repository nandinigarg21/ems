const mongoose = require("mongoose");
const express = require("express");
const Task = require("../models/task");
const User = require('../models/user')


exports.createTask = async(req,res) => {
    try{
        const{title, description, assignTo, dueDate} = req.body;
        if(!title || !assignTo){
            return res.status(400).json({
                success:false,
                message:"Title and user is required"
            })
        }

        const user = await User.findById(assignTo);
        if(!user){
            return res.status(402).json({
                success:false,
                message:"Assigned employee not found"
            })
        }

        const task = await Task.create({
            title,
            description,
            assignTo,
            dueDate,
        });

        user.task.push(task._id);
        await user.save();


        res.status(201).json({
            success:true,
            message:"Task created successfully"
        });


    }catch(error){
        console.log("Error creating task", error)
        return res.status(500).json({
            success:false,
            message:"Task not created",
            error:error.message,
        });
    }
};
 
// ✅ Get all tasks of a particular employee

exports.getTaskByEmployee = async(req,res)=>{
    try{
        const {userId} = req.params;

        const tasks = await Task.find({assignTo: userId}).populate("assignTo", "name email role");

        res.status(201).json({
            success:true,
            message:"fetch task of particular employee",
            count: tasks.length,
            tasks
        })

    }catch(error){
        console.log("Error getting task", error)
        return res.status(500).json({
            success:false,
            message:"Task not get",
            error:error.message,
        });

    }
};

//update Task status
exports.updateTaskStatus = async(req,res)=> {
    try{
        const {taskId} = req.body|| req.params;
        
        const {status} = req.body;
        console.log(taskId, status);

        if(!taskId || !status){
            return res.status(400).json({
                success:false,
                message:"All field are required"
            })
        }

            const task = await Task.findByIdAndUpdate(
            taskId,

            {status},
            {new: true}
        );

        if(!task){
            return res.status(400).json({
                success:false,
                message:"Task not found"
            });
        }
        return res.status(201).json({
            success:true,
            message:"Task status updated successfully",
            task,
        })


    }catch(error){
        console.log("Error updating task", error)
        return res.status(500).json({
            success:false,
            message:"Task not update",
            error:error.message,
        });

    }
}

exports.getAllTasks = async(req,res)=>{
    try {
        const userId = req.user._id;
        if(!userId){
            return res.status(400).json({
                success:false,
                message:"userId not found"
            })
        }
        const user = findB
    } catch (error) {
        
    }
}

