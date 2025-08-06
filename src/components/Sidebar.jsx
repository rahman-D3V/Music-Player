import React from 'react'
import { assets } from "../assets/assets"
import { useNavigate } from 'react-router-dom'

const Sidebar = () => {
  const navigate = useNavigate()
  
  return (
    <div className="w-[350px] h-full p-2 flex-col gap-2 text-white hidden lg:flex">
      {/* Navigation Section */}
      <div className="bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        {/* Subtle animated background */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-transparent to-cyan-600/5 animate-pulse" />
        
        <div className="space-y-1 relative z-10">
          <div 
            onClick={() => navigate('/')} 
            className="flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300 hover:bg-gradient-to-r hover:from-white/10 hover:to-white/5 group relative overflow-hidden"
          >
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl blur-sm" />
            
            <div className="w-7 h-7 flex items-center justify-center relative z-10">
              <img 
                className="w-full h-full brightness-90 group-hover:brightness-125 group-hover:scale-110 transition-all duration-300" 
                src={assets.home_icon} 
                alt="Home"
              />
            </div>
            <p className="font-bold text-[15px] text-white/90 group-hover:text-white transition-colors duration-300">
              Home
            </p>
            
            {/* Active indicator */}
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-green-400 to-green-600 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          
          <div className="flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300 hover:bg-gradient-to-r hover:from-white/10 hover:to-white/5 group relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl blur-sm" />
            
            <div className="w-7 h-7 flex items-center justify-center relative z-10">
              <img 
                className="w-full h-full brightness-90 group-hover:brightness-125 group-hover:scale-110 transition-all duration-300" 
                src={assets.search_icon} 
                alt="Search"
              />
            </div>
            <p className="font-bold text-[15px] text-white/90 group-hover:text-white transition-colors duration-300">
              Search
            </p>
            
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-purple-400 to-purple-600 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      </div>

      {/* Library Section */}
      <div className="bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] backdrop-blur-xl border border-white/5 rounded-2xl flex-1 overflow-hidden shadow-2xl relative">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 via-transparent to-pink-600/5 animate-pulse" />
        
        {/* Header */}
        <div className="p-6 border-b border-white/5 relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 flex items-center justify-center">
                <img 
                  className="w-full h-full brightness-110" 
                  src={assets.stack_icon} 
                  alt="Library"
                />
              </div>
              <h2 className="font-bold text-lg bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Your Library
              </h2>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                <img 
                  className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:rotate-90 transition-all duration-300" 
                  src={assets.plus_icon} 
                  alt="Add"
                />
              </button>
              <button className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 group">
                <img 
                  className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-all duration-300" 
                  src={assets.arrow_icon} 
                  alt="More"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Promotional Cards */}
        <div className="p-6 space-y-5 relative z-10 overflow-y-auto flex-1">
          {/* Create Playlist Card */}
          <div className="group relative cursor-pointer">
            {/* Outer glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Main card */}
            <div className="relative bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl p-6 transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-2xl group-hover:shadow-purple-500/25">
              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-2xl" />
              
              <div className="relative z-10">
                <h3 className="font-bold text-white text-base mb-2 leading-tight">
                  Create your first playlist
                </h3>
                <p className="text-white/90 text-sm mb-4 leading-relaxed">
                  It's easy, we'll help you
                </p>
                <button className="bg-white hover:bg-gray-100 text-gray-900 px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl group/btn">
                  <span className="group-hover/btn:tracking-wide transition-all duration-300">
                    Create playlist
                  </span>
                </button>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-white/5 rounded-full blur-2xl" />
              <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/5 rounded-full blur-xl" />
            </div>
          </div>
          
          {/* Browse Podcasts Card */}
          <div className="group relative cursor-pointer">
            {/* Outer glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Main card */}
            <div className="relative bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-6 transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-2xl group-hover:shadow-teal-500/25">
              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-2xl" />
              
              <div className="relative z-10">
                <h3 className="font-bold text-white text-base mb-2 leading-tight">
                  Let's find some podcasts
                </h3>
                <p className="text-white/90 text-sm mb-4 leading-relaxed">
                  We'll keep you updated on new episodes
                </p>
                <button className="bg-white hover:bg-gray-100 text-gray-900 px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl group/btn">
                  <span className="group-hover/btn:tracking-wide transition-all duration-300">
                    Browse podcasts
                  </span>
                </button>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-white/5 rounded-full blur-2xl" />
              <div className="absolute bottom-6 left-6 w-8 h-8 bg-white/5 rounded-full blur-lg" />
            </div>
          </div>

          {/* Recently Played Section */}
          
        </div>
        
        {/* Bottom fade effect */}
      </div>
    </div>
  )
}

export default Sidebar
