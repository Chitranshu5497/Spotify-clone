import React, { useContext } from 'react'
import { PlayerContext } from '../context/PlayerContext'

const SongItem = (props) => {
  const {playWithId}=useContext(PlayerContext)
  return (
    <div onClick={()=>playWithId(props.id)} className='min-w-45 p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26] '>
      <img className='rounded' src={props.image} alt=''></img>
      <p className='font-bold mt-2 mb-2'>{props.name}</p>
      <p className='text-slate-200 text-sm'>{props.desc}</p>
    </div>
  )
}

export default SongItem
