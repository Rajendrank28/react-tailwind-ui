import React from 'react'

import Herotext from './Herotext'
import Arrow from './Arrow'

const LeftContent = () => {
  return (
    <div className='
      px-5 py-6
      h-full w-1/4
      rounded
      text-black-900
      flex flex-col justify-between
    '>

      <Herotext/>
      <Arrow/>

    </div>
  )
}

export default LeftContent
