import React from "react";

function RectanglesGrid() {
  return (
    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex flex-col gap-1">
      {[...Array(3)].map((_, rowIndex) => (
        <div key={rowIndex} className="flex gap-1">
          {[...Array(2)].map((_, colIndex) => (
            <div 
              key={colIndex}
              className="w-[9px] h-[9px] bg-[#4A4E54] rounded-[1px]"
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default RectanglesGrid;