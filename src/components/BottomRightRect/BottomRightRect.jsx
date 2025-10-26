import React, { useState } from "react";
import GalleryHeader from "./GalleryHeader";
import AddImageButton from "./AddImageButton";
import NavigationArrow from "./NavigationArrow";
import ImageGallery from "./ImageGallery";
import QuestionMark from "../TopRightRect/QuestionMark";
import RectanglesGrid from "../TopRightRect/RectanglesGrid";

function BottomRightRect() {
  // default images when site opens
  const [images, setImages] = useState([
    "https://picsum.photos/300/250?random=1",
    "https://picsum.photos/300/250?random=2",
    "https://picsum.photos/300/250?random=3"
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleImagesAdded = (newImages) => {
    setImages(prev => [...prev, ...newImages]);
  };

  const nextImage = () => {
    if (images.length > 3 && currentIndex < images.length - 3) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevImage = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  return (
    <div className="flex-1 bg-[#363C43] rounded-[18px] p-4 pl-8 pr-12 shadow-[4px_4px_8px_0_rgba(0,0,0,0.7)] relative"> 
      
      <div className="absolute top-0 left-1"> 
        <QuestionMark />
      </div>
      
      
      <div className="absolute left-1 top-1/2 transform -translate-y-1/2"> 
        <RectanglesGrid />
      </div>
      
      
      <div className="ml-12"> 
        <div className="flex justify-between items-start mb-4">
          <div className="w-48">
            <GalleryHeader />
          </div>
          
          <div className="flex items-center gap-3 mt-2">
            <AddImageButton onImagesAdded={handleImagesAdded} />
            <div className="flex gap-2">
              <NavigationArrow direction="left" onClick={prevImage} />
              <NavigationArrow direction="right" onClick={nextImage} />
            </div>
          </div>
        </div>
        
        <ImageGallery images={images} currentIndex={currentIndex} />
      </div>
    </div>
  );
}

export default BottomRightRect;