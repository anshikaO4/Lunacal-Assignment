import React, { useRef } from "react";

const AddImageButton = ({ onImagesAdded }) => {
  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    if (files.length > 0) {
      const imageUrls = files.map(file => URL.createObjectURL(file));
      onImagesAdded(imageUrls);
    }
    // Reset the input
    event.target.value = '';
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="bg-gray-500/10 text-white px-6 py-3 text-xs font-extrabold cursor-pointer h-12 flex items-center"
        style={{
          backdropFilter: 'blur(3%)',
          borderRadius: '24px',
          boxShadow: `
            inset 0 2px 4px rgba(255, 255, 255, 0.3),
            0 4px 8px rgba(0, 0, 0, 0.4)
          `
        }}
      >
        + ADD IMAGE
      </button>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        multiple
        style={{ display: 'none' }}
      />
    </>
  );
};

export default AddImageButton;