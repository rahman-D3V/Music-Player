import React, { useContext } from 'react'
import { assets, songsData } from '../assets/assets'
import { PlayerContext } from '../context/playerContext'

const Player = () => {

    const {seekBar, seekBg, play, pause, playStatus, track, nextSong, prevSong, time,seekSong} = useContext(PlayerContext)

  return (
    <div className='bg-black h-[10%] flex justify-between items-center text-white px-4'>

        <div className='hidden lg:flex items-center gap-4'>
            <img className='w-12' src={track.image} alt="" />
            <div>
                <p>{track.name}</p>
                <p>{track.desc.slice(0,12)}</p>
            </div>
        </div>

        <div className='flex flex-col m-auto items-center gap-1'>
            <div className='flex gap-4'>
                <img src={assets.shuffle_icon} className='w-4 cursor-pointer' />
                <img src={assets.prev_icon} onClick={prevSong} className='w-4 cursor-pointer' />
                
                {
                playStatus
                ? <img src={assets.pause_icon} onClick={pause} className='w-4 cursor-pointer' />
                :
                <img src={assets.play_icon} onClick={play} className='w-4 cursor-pointer' />
                }
                <img src={assets.next_icon} onClick={nextSong} className='w-4 cursor-pointer' />
                {/* {
                    console.log(currSong)
                    
                } */}
                <img src={assets.loop_icon} className='w-4 cursor-pointer' />
            </div>

            <div className='flex items-center gap-5'>
                <p>{time.currentTime.min}:{time.currentTime.sec}</p>
                <div onClick={seekSong} ref={seekBg} className='w-[60vw] max-w-[500px] bg-gray-300 rounded-full cursor-pointer'>
                    <hr  ref={seekBar} className='h-1 border-none w-0 bg-green-800 rounded-full' />
                </div>
                <p>{time.totalTime.min}:{time.totalTime.sec}</p>
            </div>

        </div>

        <div className='hidden lg:flex items-center gap-2 opacity-75'>
            <img className='w-4' src={assets.play_icon} />
            <img className='w-4' src={assets.mic_icon} />
            <img className='w-4' src={assets.queue_icon} />
            <img className='w-4' src={assets.speaker_icon} />
            <div className='w-20 bg-slate-50 h-1 rounded cursor-pointer'>
                {/* <hr className='h-1 w-76 border-none  bg-blue-500 rounded-full' /> */}
            </div>
            <img className='w-4' src={assets.volume_icon} />
            <img className='w-4' src={assets.mini_player_icon} />
            <img className='w-4' src={assets.zoom_icon} />
        </div>
    </div>
    
  )
}

export default Player