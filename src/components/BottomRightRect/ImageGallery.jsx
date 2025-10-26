import React, { useState } from 'react';

const ImageGallery = ({ images, currentIndex }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (images.length === 0) {
    return (
      <div className="w-full h-48 bg-gray-700 rounded-[23px] flex items-center justify-center text-gray-400 text-sm shadow-lg">
        No Images
      </div>
    );
  }

  // Always show up to 3 images starting from currentIndex
  const visibleImages = [];
  for (let i = 0; i < 3; i++) {
    const index = currentIndex + i;
    if (index < images.length) {
      visibleImages.push({
        url: images[index],
        index: index
      });
    }
  }

  return (
    <div className="flex gap-3">
      {visibleImages.map(({ url, index }) => (
        <div 
          key={index}
          className="flex-1 transition-all duration-300 relative"
          style={{
            transform: hoveredIndex === index ? 'scale(1.08)' : 'scale(1)',
            zIndex: hoveredIndex === index ? 10 : 1
          }}
        >
          <img
            src={url}
            alt={`Gallery ${index + 1}`}
            className="w-full h-48 object-cover rounded-[23px] cursor-pointer transition-all duration-300"
            style={{
              // Keep grayscale filter - black & white by default, color on hover
              filter: hoveredIndex === index ? 'grayscale(0%)' : 'grayscale(100%)',
              // Add enhanced shadow on hover
              boxShadow: hoveredIndex === index 
                ? '0 10px 25px rgba(0, 0, 0, 0.5), 0 6px 12px rgba(0, 0, 0, 0.3)'
                : '0 4px 12px rgba(0, 0, 0, 0.3)'
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          />
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;