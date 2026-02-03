import React from 'react'

const Navbar = () => {


  return (
    <div className='flex items-center justify-between px-10 py-4'>
        <h4 className='bg-black  text- text-white px-5 py-3 rounded-full uppercase'>Target Audience</h4>

        <button className='bg-gray-200 px-6 py-2 tracking-wider text-sm rounded'>
          Digital Banking Platform
        </button>
    </div>
  )
}

export default Navbar
