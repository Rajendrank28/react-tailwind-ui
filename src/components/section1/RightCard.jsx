import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='relative w-60 h-full rounded-3xl overflow-hidden shrink-0'>

      {/* Background image */}
      <img
        src={props.img}
        alt=''
        className='absolute inset-0 w-full h-full object-cover'
      />

      {/* Optional dark overlay (better text readability) */}
      <div className='absolute inset-0 bg-black/40'></div>

      {/* Content */}
      <RightCardContent id={props.id} color={props.color} tag={props.tag} intro={props.intro} />

    </div>
  )
}

export default RightCard
