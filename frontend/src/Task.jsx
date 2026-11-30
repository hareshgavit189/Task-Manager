import React from 'react'
import Header from './components/Header'
import TaskList from './components/TaskList'


const Task = () => {
  return (
    <div className='w-full min-h-screen h-auto bg-white-50 mx-auto p-6 sm:p-8 lg:p-10 rounded inset-shadow-sm shadow-2xl'>
        
        <Header />
        <TaskList />
    </div>
  )
}

export default Task