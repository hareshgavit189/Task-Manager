import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import NewTask from './NewTask';
import apiClient from '../axios.config';


const TaskList = () => {

    const [selected, setSelected] = useState("All");
    const [tasks, setTasks] = useState([]);
    const [pendingTasks, setPendingTasks] = useState([]);
    const [completedTasks, setCompletedTasks] = useState([]);

    const [taskCounter, setTaskCounter] = useState({
        total: 0,
        completed: 0,
        pending: 0,
        progress: 0
    });

    const getTaskCount = async() => {
        try{
            const response = await apiClient.get("/api/tasks");
            const data = response.data;
            setTaskCounter({
                total: response.data.count,
                completed: data.completedTaskCount,
                pending: data.pendingTaskCount,
                progress: Number(data.progress).toFixed(0)
            })
            
        }catch(error){
            toast.error(error.response?.data?.message || "Error while get all tasks");
            // console.log("Error while get all tasks: ", error);
            // console.log(error.response?.data);
        }
    }

    const getTasks = async() => {
        try{
            setSelected("All");

            const response = await apiClient.get("/api/tasks");
            const data = response.data;
            setTasks(data.data);
            setPendingTasks(data.pendingData);
            setCompletedTasks(data.completedData);
            setTaskCounter({
                total: response.data.count,
                completed: data.completedTaskCount,
                pending: data.pendingTaskCount,
                progress: Number(data.progress).toFixed(0)
            })
            
        }catch(error){
            toast.error(error.response?.data?.message || "Error while get all tasks");
            // console.log("Error while get all tasks: ", error);
            // console.log(error.response?.data);
        }
    }
    useEffect(() => {
        getTasks();
    }, []);


    const handleCheckbox = async(id, completed) => {
        try{
            await apiClient.patch(`/api/task/patch/${id}`, {
                completed: !completed
            });

            setTasks((prev) => 
                prev.map((task) => 
                    task._id === id ? {...task, completed: !completed} : task
                )
            );

            toast.success("Task status updated!");
            await getTasks();

        }catch(error){
            toast.error(error.response?.data?.message ||"Failed to update task!");
            //console.log("Error while update task status: ", error);
        }
    }

    const handleDelete = async(id) => {
        try{
            const response = await apiClient.delete(`/api/task/delete/${id}`);
            toast.success(response.data.message);

            await getTasks();
    
        }catch(error){
                
            toast.error(error.response?.data?.message || "Failed to delete task");
           // console.log("Error while deleting task:", error);
        }
    }

    const handlePendingData = async() => {
        // try{
        //  

        //     const response = await apiClient.get("/api/tasks");
        //     const data = response.data;
        //     setTasks(data.pendingData);
            
        // }catch(error){
        //     toast.error(error.response?.data?.message || "Error while get all Pending tasks");
        // }
        setSelected("Pending");
        setTasks(pendingTasks);
    }
    const handleCompletedData = async() => {
        // try{
        //     

        //     const response = await apiClient.get("/api/tasks");
        //     const data = response.data;
        //     setTasks(data.completedData);
            
        // }catch(error){
        //     toast.error(error.response?.data?.message || "Error while get all Pending tasks");
        // }
        setSelected("Completed");
        setTasks(completedTasks);
    }

  return (
        <>  
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6'>
                <div className='bg-yellow-400 w-full px-6 py-6 rounded-xl  transition delay-100 duration-200 ease-in-out hover:-translate-y-1 hover:scale-100 hover:bg-yellow-500'>
                    <p className='font-medium text-xl pb-2'>Total tasks</p>
                    <h2 className='text-3xl font-bold bg-white max-w-1/2 text-center rounded-xl py-2'>{taskCounter.total}</h2>
                </div>
                <div className='bg-green-400 w-full px-6 py-6 rounded-xl  transition delay-100 duration-200 ease-in-out hover:-translate-y-1 hover:scale-100 hover:bg-green-500'>
                    <p className='font-medium text-xl pb-2'>Completed</p>
                    <h2 className='text-green-900 text-3xl font-bold bg-white max-w-1/2 text-center rounded-xl py-2'>{taskCounter.completed}</h2>
                </div>
                <div className='bg-red-400 w-full px-6 py-6 rounded-xl  transition delay-100 duration-200 ease-in-out hover:-translate-y-1 hover:scale-100 hover:bg-red-500'>
                    <p className='font-medium text-xl pb-2'>Pending</p>
                    <h2 className='text-red-900 text-3xl font-bold bg-white max-w-1/2 text-center rounded-xl py-2'>{taskCounter.pending}</h2>
                </div>
                <div className='bg-purple-400 w-full px-6 py-6 rounded-xl  transition delay-100 duration-200 ease-in-out hover:-translate-y-1 hover:scale-100 hover:bg-purple-500'>
                    <p className='font-medium text-xl pb-2'>Progress</p>
                    <h2 className='text-3xl font-bold bg-white max-w-1/2 text-center rounded-xl py-2'>{taskCounter.progress}%</h2>
                </div>
            </div>

            <div className='my-8'>
                <div className='text-xl font-bold flex items-center justify-between'>
                    <h3>Overall Progress</h3>
                    <p>{taskCounter.progress}%</p>
                </div>
                <div className='w-full h-2.5 my-2 bg-gray-200 rounded-full'>
                    <div 
                        className='w- h-2.5 bg-teal-400 rounded-full'
                        style={{width: `${taskCounter.progress}%`}}
                    ></div>
                </div>
                <p>{taskCounter.completed} of {taskCounter.total} tasks completed</p>
            </div>


            <NewTask onTaskUpdate={getTasks}/>


            <div>
                <div className='flex items-center justify-between mt-6'>
                    <h3 className='text-xl font-bold'>Task List</h3>
                    <div className='text-lg font-bold mx-1 sm:p-1'>
                        <button 
                            onClick={getTasks}
                            className={`lg:mx-3 p-2 rounded-xl transition-colors ${
                                selected === "All" ? "bg-slate-400 text-black" : "hover:bg-slate-200"
                            }`}
                        >
                            All
                        </button>
                        <button 
                            onClick={handlePendingData}
                            className={`lg:mx-3 p-2 rounded-xl transition-colors ${
                                selected === "Pending" ? "bg-slate-400 text-black" : "hover:bg-slate-200"
                            }`}
                        >
                            Pending
                        </button>
                        <button 
                            onClick={handleCompletedData}
                            className={`lg:mx-3 p-2 rounded-xl transition-colors ${
                                selected === "Completed" ? "bg-slate-400 text-black" : "hover:bg-slate-200"
                            }`}
                        >
                            Done
                        </button>
                    </div>
                </div>

                {selected === "All" && tasks.length === 0 && (
                    <p className="text-center text-gray-500 mt-6">
                        No tasks found. Create your first task!
                    </p>
                )}
                {selected === "Pending" && tasks.length === 0 && (
                    <p className="text-center text-gray-500 mt-6">
                        No Pending tasks found. Please create a task!
                    </p>
                )}
                {selected === "Completed" && tasks.length === 0 && (
                    <p className="text-center text-gray-500 mt-6">
                        No Completed tasks found. Please complete pending tasks!
                    </p>
                )}

                <div className='grid sm:grid-cols-1 lg:grid-cols-2 lg:gap-6 gap-4'>
                    {tasks.map((task) => {
                        return(
                            <div key={task._id} className='bg-slate-200 w-full gap-3 px-2 py-4 sm:p-4 lg:p-6 rounded-xl flex items-center justify-between  transition delay-100 duration-200 ease-out-in hover:scale-105 hover:bg-slate-300'>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        checked={task.completed}
                                        onChange={() => handleCheckbox(task._id, task.completed)}
                                        className='peer sr-only'
                                    />
                                    <span className='w-5 h-5 rounded-full border-2 border-gray-500  peer-checked:bg-green-500 peer-checked:border-green-500'>
                                    </span>
                                    <div className={`text-lg px-2 ${task.completed ? "line-through text-gray-400" : ""}`}>
                                        <p>{task.title}</p>
                                        <div className="text-sm">
                                            {task.description}
                                        </div>
                                    </div>
                                </label>

                                <div className='text-lg flex gap-2 sm:gap-6 lg:gap-8'>
                                    <h2 className='bg-red-100 p-2 rounded-xl shadow-md'>{task.completed ? "Done" : "Pending"} </h2>
                                    <button 
                                        onClick={() => handleDelete(task._id)}
                                        className='bg-red-400 p-2 rounded border-2 border-red-500  transition delay-100 duration-200 ease-out-in hover:-translate-x-1 hover:scale-100 hover:bg-red-500'
                                    >
                                        Delete
                                    </button>
                                </div> 
                            </div>
                        );
                    })}
                    
                </div>
            </div>

            
        </>
        

        
    )
}

export default TaskList