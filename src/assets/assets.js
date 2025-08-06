import bell_icon from './bell.png'
import home_icon from './home.png'
import like_icon from './like.png'
import loop_icon from './loop.png'
import mic_icon from './mic.png'
import next_icon from './next.png'
import play_icon from './play.png'
import pause_icon from './pause.png'
import plays_icon from './plays.png'
import prev_icon from './prev.png'
import search_icon from './search.png'
import shuffle_icon from './shuffle.png'
import speaker_icon from './speaker.png'
import stack_icon from './stack.png'
import zoom_icon from './zoom.png'
import plus_icon from './plus.png'
import arrow_icon from './arrow.png'
import mini_player_icon from './mini-player.png'
import queue_icon from './queue.png'
import volume_icon from './volume.png'
import arrow_right from './right_arrow.png'
import arrow_left from './left_arrow.png'
import spotify_logo from './spotify_logo.png'
import clock_icon from './clock_icon.png'
import img1 from './img1.jpg'
import img2 from './img2.jpg'
import img3 from './img3.jpg'
import img4 from './img4.jpg'
import img5 from './img5.jpg'
import img6 from './img6.jpg'
import img7 from './img7.jpg'
import img8 from './img8.jpg'
import img9 from './img9.jpg'
import img10 from './img10.jpg'
import img11 from './img11.jpg'
import img12 from './img12.jpg'
import img13 from './img13.jpg'
import img14 from './img14.jpg'
import img15 from './img15.jpg'
import img16 from './img16.jpg'
import song1 from  './song1.mp3'
import song2 from  './song2.mp3'
import song3 from  './song3.mp3'
import Khoobsurat from './Khoobsurat _ Stree 2.mp3'
import criminal from './criminal.mp3'
import Sapphire from './Sapphire.mp3'
import Hukum from './Hukum.mp3'
import DieWithASmile from './DieWithASmile.mp3'
import Despacito from './Despacito.m4a'
import WakaWaka from './WakaWaka.mp3'
import Starboy from './Starboy.mp3'

export const assets = {
    bell_icon,
    home_icon,
    like_icon,
    loop_icon,
    mic_icon,
    next_icon,
    play_icon,
    plays_icon,
    prev_icon,
    search_icon,
    shuffle_icon,
    speaker_icon,
    stack_icon,
    zoom_icon,
    plus_icon,
    arrow_icon,
    mini_player_icon,
    volume_icon,
    queue_icon,
    pause_icon,
    arrow_left,
    arrow_right,
    spotify_logo,
    clock_icon
}

export const albumsData = [
    {   
        id:0,
        name: "Top 50 Global",
        image: img8,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#2a4365"
    },
    {   
        id:1,
        name: "Top 50 India",
        image: img9,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#22543d"
    },
    {   
        id:2,
        name: "Trending India",
        image: img10,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#742a2a"
    },
    {   
        id:3,
        name: "Trending Global",
        image: img16,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#44337a"
    },
    {   
        id:4,
        name: "Mega Hits,",
        image: img11,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#234e52"
    },
    {   
        id:5,
        name: "Happy Favorites",
        image: img15,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#744210"
    }
]

export const songsData = [
    {
        id:0,
        name: "Criminal",
        image: "https://live.staticflickr.com/6220/6361374641_8b6f40a939_z.jpg",
        file:criminal,
        desc:"Britney Spears",
        duration:"3:00"
    },
    {
        id:1,
        name: "Sapphire",
        image: "https://i.scdn.co/image/ab67616d0000b27340a45ca092aef8011606ea27",
        file:Sapphire,
        desc:"Ed Sheeran",
        duration:"2:20"
    },
    {
        id:2,
        name: "Hukum",
        image: "https://upload.wikimedia.org/wikipedia/en/2/24/Hukum_%E2%80%93_Thalaivar_Alappara_%28from_%22Jailer%22%29.jpg",
        file:Hukum,
        desc:"Anirudh",
        duration:"2:32"
    },
    {
        id:3,
        name: "Starboy",
        image: "https://i.discogs.com/J8N5E4mA5mnLD9vh_4eZqwCeHgv5CS1I3nrraZxWC3U/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTEyMjY3/Mzg5LTE3NDQxNDQ5/OTAtMTg0NC5wbmc.jpeg",
        file:Starboy,
        desc:"The Weeknd",
        duration:"2:50"
    },
    {
        id:4,
        name: "Die with a Smile",
        image: "https://lh3.googleusercontent.com/x5ST0wHIxD__IIxHF1UqUgXP4QW58ouj1EHROC9I5yHIb8cmoNr9rL54RfA-BnYay_eWmmOJfXNuFqmPEA=w544-h544-l90-rj",
        file:DieWithASmile,
        desc:"Lady Gaga",
        duration:"3:10"
    },
    {
        id:5,
        name: "Despacito",
        image: "https://i.scdn.co/image/ab67616d0000b273ef0d4234e1a645740f77d59c"    ,
        file:Despacito,
        desc:"Luis Fonsi",
        duration:"2:45"
    },
    {
        id:6,
        name: "Waka Waka",
        image: "https://cdn-images.dzcdn.net/images/cover/c0f5ca759d3ef5111c5bbe3ea9eaf192/1900x1900-000000-80-0-0.jpg",
        file:WakaWaka,
        desc:"Shakira ",
        duration:"2:18"
    },
    {
        id:7,
        name: "Khoobsurat",
        image: "https://c.saavncdn.com/344/Khoobsurat-From-Stree-2-Hindi-2024-20250305173304-500x500.jpg",
        file:Khoobsurat,
        desc:"Stree 2",
        duration:"2:35"
    }
]