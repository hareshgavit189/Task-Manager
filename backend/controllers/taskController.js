import Task from "../models/Task.js";

export const createTask = async(req, res) => {
    try{
        const newTask = new Task(req.body);
        const {title} = newTask;

        if(!title){
             return res.status(400).json({message: "Title is required!"});
        }

        const savedTask = await newTask.save();
        res.status(200).json({
            message: "Task Created Successfully.",
            task: savedTask
        })

    }catch(error) {
        console.log("Internal Server Error:", error);
        return res.status(500).json({
            message: "Internal Server Error",
            error
        });
    }
}

export const getAllTasks = async(req, res) => {
    try{
        const taskData = await Task.find();
        const completedData = await Task.find({completed: true});
        const pendingData = await Task.find({completed: false});
        const progress = (completedData.length/taskData.length) * 100;

        res.status(200).json({
            success: true,
            count: taskData.length,
            completedTaskCount: completedData.length,
            pendingTaskCount: pendingData.length,
            progress: progress,
            data: taskData,
            completedData: completedData,
            pendingData: pendingData
        });

    }catch(error) {
        console.log("Internal Server Error:", error);
        return res.status(500).json({
            message: "Internal Server Error",
            error
        });
    }
}

export const getPendingTasks = async(req, res) => {
    try{
        const taskData = await Task.find({completed: false});

        res.status(200).json({
            success: true,
            count: taskData.length,
            data: taskData
        });

    }catch(error) {
        console.log("Internal Server Error:", error);
        return res.status(500).json({
            message: "Internal Server Error",
            error
        });
    }
}

export const getCompletedTasks = async(req, res) => {
    try{
        const taskData = await Task.find({completed: true});

        res.status(200).json({
            success: true,
            count: taskData.length,
            data: taskData
        });

    }catch(error) {
        console.log("Internal Server Error:", error);
        return res.status(500).json({
            message: "Internal Server Error",
            error
        });
    }
}

export const patchTask = async(req, res) => {
    try{
        const {id} = req.params;

        const updatedTask = await Task.findByIdAndUpdate(id, req.body, {
            returnDocument: 'after',
        });

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found!"
            });
        }

        res.status(200).json({
            message: "Task updated successfuly..",
            data: updatedTask
        });

    }catch(error) {
        console.log("Internal Server Error:", error);
        return res.status(500).json({
            message: "Internal Server Error",
            error
        });
    }
}

export const deleteTask = async(req, res) => {
    try{
        const {id} = req.params;

        const deletedTask = await Task.findByIdAndDelete(id);
        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found!"
            });
        }

        res.status(200).json({
            message: "Task deleted successfuly.",
            data: deletedTask
        });

    }catch(error) {
        console.log("Internal Server Error:", error);
        return res.status(500).json({
            message: "Internal Server Error",
            error
        });
    }
}