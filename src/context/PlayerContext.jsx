import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const PlayerContext = createContext();

const PlayerContextProvider = ({ children }) => {
  const audioRef = useRef(null);
  const seekBg = useRef();
  const seekBar = useRef();

  const [currSong, setCurrSong] = useState(0);
  const [track, setTrack] = useState(songsData[currSong]);
  const [playStatus, setPlayStatus] = useState(false);

  

  const [time, setTime] = useState({
    currentTime: {
      sec:'00',
      min:'00'
    },
    totalTime: {
      sec:'43',
      min:'03'
    }
  })

  const play = ()=> {
    audioRef.current.play();
    setPlayStatus(true)
  }

  const pause = ()=> {
    audioRef.current.pause();
    setPlayStatus(false)
  }


  const playWithID =  async (id) => {
    await setTrack(songsData[id])
    await audioRef.current.play();
    setPlayStatus(true)
  }

  const prevSong = async () => {
    if(track.id > 0){
      await setTrack(songsData[track.id - 1])
      await audioRef.current.play();
      setPlayStatus(true);
    }
  }

  const nextSong = async () => {
    if(track.id < songsData.length-1){
      await setTrack(songsData[track.id + 1])
      await audioRef.current.play();
      setPlayStatus(true);
    }
  }

  const seekSong = async (e) => {
    audioRef.current.currentTime = ((e.nativeEvent.offsetX / seekBg.current.offsetWidth) * audioRef.current.duration)
  }

  useEffect(() => {
     setTimeout(() => {
      audioRef.current.ontimeupdate = () => {

        const duration = audioRef.current.duration;

        if (isNaN(duration) || !duration) return; // ✅ Prevent NaN bug

        seekBar.current.style.width = Math.floor((audioRef.current.currentTime / audioRef.current.duration) * 100) + '%'

        setTime({
  currentTime: {
    sec: String(Math.floor(audioRef.current.currentTime % 60)).padStart(2, '0'),
    min: String(Math.floor(audioRef.current.currentTime / 60)).padStart(2, '0'),
  },
  totalTime: {
    sec: String(Math.floor(audioRef.current.duration % 60)).padStart(2, '0'),
    min: String(Math.floor(audioRef.current.duration / 60)).padStart(2, '0'),
  }
});
      }
    },1000)
  },[audioRef])
  
  
  
  
  const contextValue = {
    audioRef,
    seekBar,seekBg,
    track,setTrack,
    playStatus,setPlayStatus,
    time, setTime,
    play, pause,
    currSong,
    playWithID,
    prevSong, nextSong,
    seekSong
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;
