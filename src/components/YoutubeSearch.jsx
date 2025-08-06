import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Add this import
import { assets } from '../assets/assets';

const YoutubeSearch = () => {
  const navigate = useNavigate(); // Add this hook
  const API_KEY = import.meta.env.VITE_YT_API_KEY;
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState([]);
  const [currentVideoId, setCurrentVideoId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  

  const fetchYouTubeSongs = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
          query
        )}&type=video&maxResults=6&key=${API_KEY}`
      );
      
      if (!res.ok) throw new Error('Failed to fetch videos');
      
      const data = await res.json();
      setVideos(data.items || []);
    } catch (err) {
      setError('Error fetching videos. Please try again.');
      console.error('YouTube API error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchYouTubeSongs();
  };

  const playVideo = (videoId) => {
    setCurrentVideoId(videoId);
  };

  const closeVideo = () => {
    setCurrentVideoId(null);
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] p-4 sm:p-6 lg:p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-transparent to-pink-900/10 animate-pulse" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Home Button - New Addition */}
        <div className="mb-6">
          <button 
            onClick={() => navigate('/')}
            className="group cursor-pointer relative overflow-hidden bg-black/40 backdrop-blur-xl border border-white/10 hover:border-white/20 text-white px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:bg-black/60 flex items-center gap-3"
          >
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
            
            <div className="relative  z-10 flex items-center gap-3">
              <img 
                className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" 
                src={assets.home_icon} 
                alt="Home" 
              />
              <span className="font-semibold group-hover:tracking-wide transition-all duration-300">
                Back to Home
              </span>
            </div>
          </button>
        </div>

        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            Smart Search
          </h1>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Enjoy ad-free music streaming from YouTube with our smart search.
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-3xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="space-y-6">
            {/* Search Input */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 rounded-2xl blur-sm opacity-25 group-hover:opacity-50 transition-opacity duration-500" />
              
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-1">
                <div className="flex items-center">
                  <div className="absolute left-6 z-10">
                    <img src={assets.search_icon} className="w-5 h-5 opacity-60" alt="Search" />
                  </div>
                  
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for songs, artists, or albums..."
                    className="w-full pl-14 pr-6 py-4 sm:py-5 bg-transparent text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg"
                  />
                  
                  <button
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="group/btn cursor-pointer relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 text-white font-bold sm:py-3 px-6 py-2  sm:px-8 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg disabled:hover:scale-100 disabled:cursor-not-allowed mr-1"
                  >
                    <span className="relative mr-5 sm:mr-0 pr-9 sm:pr-0  z-10 group-hover/btn:tracking-wide transition-all duration-300">
                      {loading ? 'Searching...' : 'Search'}
                    </span>
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700" />
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-3xl mx-auto mb-8">
            <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4 text-red-300 text-center backdrop-blur-md">
              <p className="font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-purple-600/20 rounded-full"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        )}

        {/* Results Grid - 6 Videos in 2 rows of 3 */}
        {videos.length > 0 && !loading && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Search Results
              </h2>
              <p className="text-gray-400">Found {videos.length} videos for "{query}"</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {videos.slice(0, 6).map((video) => (
                <div 
                  key={video.id.videoId} 
                  onClick={() => playVideo(video.id.videoId)}
                  className="group relative cursor-pointer"
                >
                  {/* Outer glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Main card */}
                  <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 group-hover:scale-105 group-hover:bg-black/60 group-hover:border-white/20">
                    
                    {/* Video Thumbnail */}
                    <div className="relative aspect-video overflow-hidden">
                      <img 
                        src={video.snippet.thumbnails.medium.url} 
                        alt={video.snippet.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      
                      {/* Play overlay */}
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="relative">
                          <div className="bg-white rounded-full p-4 shadow-2xl">
                            <svg className="w-8 h-8 text-black fill-current ml-1" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z"/>
                            </svg>
                          </div>
                          {/* Pulse effect */}
                          <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-20" />
                        </div>
                      </div>
                      
                      {/* Duration badge */}
                      <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded-md font-medium">
                        Video
                      </div>
                    </div>
                    
                    {/* Video Info */}
                    <div className="p-4 space-y-2">
                      <h3 className="font-bold text-white text-sm leading-tight line-clamp-2 group-hover:text-purple-300 transition-colors duration-300">
                        {video.snippet.title}
                      </h3>
                      <p className="text-gray-400 text-xs group-hover:text-gray-300 transition-colors duration-300">
                        {video.snippet.channelTitle}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {new Date(video.snippet.publishedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Video Player Modal */}
        {currentVideoId && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-6xl aspect-video">
              {/* Close Button */}
              <button
                onClick={closeVideo}
                className="absolute -top-12 right-0 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors duration-200 z-10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              {/* YouTube Embed */}
              <div className="w-full h-full rounded-xl overflow-hidden shadow-2xl">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=1`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default YoutubeSearch;
