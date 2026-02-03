import React from 'react'
import { ArrowUpRight } from "lucide-react"
import RightCard from './RightCard'

const RightContent = (props) => {
  console.log(props);
  
  return (
    <div id='right' className='p-5 h-full w-2/3 rounded flex gap-5 overflow-x-auto  justify-between'>
        {props.users.map(function(elem,idx) {
           return <RightCard key={idx} color={elem.color} id={idx} img={elem.img}  tag={elem.tag} intro={elem.intro}/> 
        })}
    </div>
  )
}

export default RightContent
