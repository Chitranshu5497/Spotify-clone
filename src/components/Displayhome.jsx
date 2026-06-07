import React from 'react'
import Navbar from './Navbar'
import { albumsData, songsData } from '../assets/assets'
import AlbumItem from './AlbumItem'
import SongItem from './SongItem'

const Displayhome = () => {
  return (
    <div>
      <Navbar/>
      <div className='mb-4'>
        <h1 className='my-5 font-bold text-2xl'>Featured charts</h1>
        <div className='flex overflow-auto scrollbar-none'>
          {albumsData.map((elem,index)=>(
          <AlbumItem key={index} name={elem.name} desc={elem.desc} id={elem.id} image={elem.image}/>
        ))}
        </div>
      </div>
      <div className='mb-4'>
        <h1 className='my-5 font-bold text-2xl'>Today's hits</h1>
        <div className='flex overflow-auto scrollbar-none'>
          {songsData.map((elem,index)=>(
          <SongItem key={index} name={elem.name} desc={elem.desc} id={elem.id} image={elem.image}/>
        ))}
        </div>
      </div>
    </div>
  )
}

export default Displayhome
