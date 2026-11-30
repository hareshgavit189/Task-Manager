import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import apiClient from '../axios.config';
  

const NewTask = ({onTaskUpdate}) => {

    const [task, setTask] = useState({
        title: "",
        description: ""
    });

    const handleChange = (e) => {
        const {name, value} = e.target;

        setTask((prev) => ({
            ...prev, [name]: value
        }))
    }


    const handleSubmit = async(e) => {
        e.preventDefault();

        try{
            const response = await apiClient.post("/api/task", task);
            toast.success(response.data.message);
            
            setTask({
                title: "",
                description: ""
            });

            await onTaskUpdate();

        }catch(error){
            
            toast.error(error.response?.data?.message || "Error while add Task");
            //console.log("Error while add task: ", error);
        }
    }


  return (
        <>
            
            <div>
                <h3 className='text-xl font-medium'>Add a new task</h3>
                <form 
                    onSubmit={handleSubmit}
                    className='flex items-center justify-between gap-3 mt-2'
                >
                    <input 
                        type="text" 
                        name='title'
                        value={task.title}
                        onChange={handleChange}
                        placeholder='title'
                        required
                        className='text-lg h-10 border-blue-400 border-2 w-1/4 rounded-full  px-4 sm:px-6 lg:px-8'
                    />
                    <input 
                        type="text" 
                        name='description'
                        value={task.description}
                        onChange={handleChange}
                        placeholder='description'
                        className='text-lg h-10 border-blue-400 border-2 w-2/4 rounded-full  px-4 sm:px-6 lg:px-8'
                    />
                    <button 
                        type='submit'
                        className='text-lg font-medium w-1/4 border-2 bg-blue-600 border-blue-500 p-2 rounded-full  transition delay-100 duration-200 hover:bg-blue-600'
                    >
                        Add Task
                    </button>
                </form>
            </div>

        </>
  )
}

export  default NewTask;