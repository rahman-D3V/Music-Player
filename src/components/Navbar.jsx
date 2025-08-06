import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full ">
      {/* Main Navigation */}
      <div className="flex justify-between items-center p-3 sm:p-4 lg:p-6">
        {/* Left - Navigation Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button 
            onClick={() => navigate(-1)} 
            className="w-8 h-8 sm:w-9 sm:h-9 bg-black/70 rounded-full flex items-center justify-center hover:bg-black transition-colors duration-200"
          >
            <img 
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-80" 
              src={assets.arrow_left} 
              alt="Back" 
            />
          </button>
          
          <button 
            onClick={() => navigate(1)} 
            className="w-8 h-8 sm:w-9 sm:h-9 bg-black/70 rounded-full flex items-center justify-center hover:bg-black transition-colors duration-200"
          >
            <img 
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-80" 
              src={assets.arrow_right} 
              alt="Forward" 
            />
          </button>
        </div>
        
        {/* Right - Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
          {/* Explore Premium - Hidden on mobile, show on tablet+ */}
          <button className="hidden sm:block bg-white text-black px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold hover:scale-105 transition-transform duration-200">
            <span className="hidden lg:inline">Explore Premium</span>
            <span className="lg:hidden">Premium</span>
          </button>
          
          {/* Smart Search - Always visible but responsive sizing */}
          <button 
            onClick={() => navigate('/search')} 
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold text-white transition-all duration-200"
          >
            <span className="hidden sm:inline cursor-pointer">Smart Search</span>
            <span className="sm:hidden cursor-pointer">Search</span>
          </button>
          
          {/* Profile Avatar */}
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center font-semibold text-white text-xs sm:text-sm cursor-pointer hover:scale-105 transition-transform duration-200">
            H
          </div>
        </div>
      </div>

      {/* Filter Pills - Responsive with horizontal scroll */}
      <div className="px-3 sm:px-4 lg:px-6 pb-3 sm:pb-4">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <span className="bg-white text-black px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap flex-shrink-0">
            All
          </span>
          <span className="bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm cursor-pointer transition-colors duration-200 whitespace-nowrap flex-shrink-0">
            Music
          </span>
          <span className="bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm cursor-pointer transition-colors duration-200 whitespace-nowrap flex-shrink-0">
            Podcasts
          </span>
          {/* Additional filters - show more on larger screens */}
         
          
         
        </div>
      </div>
    </div>
  );
};

export default Navbar;
