import React, { useState } from "react";

const NavigationArrow = ({ direction, onClick }) => {
  const [isClicked, setIsClicked] = useState(false);
  const isLeft = direction === 'left';
  
  const handleClick = () => {
    setIsClicked(true);
    onClick();
    setTimeout(() => setIsClicked(false), 200);
  };

  return (
    <button
      onClick={handleClick}
      className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 text-gray-400 text-xl font-bold"
      style={{
        background: isClicked 
          ? 'linear-gradient(120deg, #87CEFA 0%, #000000 100%)'
          : 'linear-gradient(180deg, #303439 0%, #161718 100%)',
        transform: isClicked ? 'scale(0.95)' : 'scale(1)'
      }}
    >
      {isLeft ? '←' : '→'}
    </button>
  );
};

export default NavigationArrow;