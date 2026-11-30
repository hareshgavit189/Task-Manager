import { useState } from 'react'
import Task from './Task'
import { Toaster } from "react-hot-toast";

function App() {

  return (
    <>
      <Toaster position='top-right' />
      <div className='w-full lg:p-10'>
        <Task />
      </div>
    </>
  )
}

export default App
