import React from 'react'
import { useNavigate } from 'react-router-dom'

const AlbumItem = (props) => {
    const navigate=useNavigate()
  return (
    <div onClick={()=>navigate(`/album/${props.id}`)} className='min-w-45 p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26] '>
      <img className='rounded' src={props.image} alt=''></img>
      <p className='font-bold mt-2 mb-2'>{props.name}</p>
      <p className='text-slate-200 text-sm'>{props.desc}</p>
    </div>
  )
}

export default AlbumItem
