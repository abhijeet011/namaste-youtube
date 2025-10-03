import { useRef } from 'react';
import Button from './Button';
const buttonNames = [
  'All',
  'Live',
  'Music',
  'Gaming',
  'Songs',
  'Soccer',
  'Cricket',
  'Cooking',
  'Valentines',
  'News',
  'Recently Uploaded',
  'New to you',
];
const ButtonList = () => {
  const scrollContainerRef = useRef(null);
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -200, // Scroll amount
        behavior: 'smooth', // For a smooth scrolling effect
      });
    }
  };

  // Function to scroll the container to the right
  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 200, // Scroll amount
        behavior: 'smooth', // For a smooth scrolling effect
      });
    }
  };
  return (
    <div className="relative flex items-center max-w-fit">
      {/* Left Scroll Button */}
      <button
        onClick={scrollLeft}
        className="absolute left-0 z-10 p-2 bg-white bg-opacity-75 rounded-full shadow-md hover:bg-gray-100 transition-all duration-200 cursor-pointer"
        aria-label="Scroll Left"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-gray-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {/* Scrollable Container */}
      <div
        ref={scrollContainerRef}
        className="flex items-center overflow-x-scroll whitespace-nowrap scrollbar-hide py-2 mx-12"
      >
        {buttonNames.map((name, index) => (
          <Button key={index} name={name} />
        ))}
      </div>

      {/* Right Scroll Button */}
      <button
        onClick={scrollRight}
        className="absolute right-0 z-10 p-2 bg-white bg-opacity-75 rounded-full shadow-md hover:bg-gray-100 transition-all duration-200 cursor-pointer"
        aria-label="Scroll Right"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-gray-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </div>
  );
};

export default ButtonList;
