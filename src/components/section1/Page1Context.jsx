import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Context = (props) => {
  return (
    <div className='pb-20 pt-5 px-10 flex justify-between items-center  gap-10 h-[90vh] rounded bg-amber-0 gap 6'>
        <LeftContent/>
        <RightContent users={props.users}/>
    </div>
  )
}

export default Page1Context