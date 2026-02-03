import React from 'react'
import { MoveRight } from "lucide-react"

const RightCardContent = (props) => {
  return (
    <div className='absolute inset-0 z-10 p-6 flex flex-col justify-between'>

      {/* Top badge */}
      <h2 className='
        bg-white
        rounded-full
        text-lg font-bold
        h-10 w-10
        grid place-items-center
      '>
        {props.id+1}
      </h2>

      {/* Bottom content */}
      <div>
        <p className=' text-white text-sm md:text-base leading-normal mb-6'>
          {props.intro}
        </p>

        <div className='flex justify-between items-center'>
          <button style={{backgroundColor:props.color}} className='rounded-md text-white font-medium px-4 py-1'>
            {props.tag}
          </button>

          <button className='bg-blue-700 rounded-md text-white p-2'>
            <MoveRight size={16} />
          </button>
        </div>
      </div>

    </div>
  )
}

export default RightCardContent
