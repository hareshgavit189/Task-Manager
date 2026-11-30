import React from 'react'

const Header = () => {
  return (
    <div className='flex items-center justify-between'>
        <div>
            <h1 className='text-3xl font-bold mb-2'>My Tasks</h1>
            <p className='text-lg'>Your daily productivity dashboard</p>
        </div>
        <button type='button' className='bg-green-500 border-2 border-green-500 shadow-lg shadow-green-500/50 rounded p-1 text-sm'>Active</button>
    </div>
  )
}

export default Header