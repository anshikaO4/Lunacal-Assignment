import React, { useState } from "react";

function TabBar({ activeTab, setActiveTab, tabs, tabRefs, indicatorStyle }) {
  const [hoverTab, setHoverTab] = useState(null);

  return (
    <div className="bg-[#171717] rounded-[23px] h-[68px] p-2 relative w-[90%] mx-auto">
      {/* Sliding black indicator with same padding as animation rectangle */}
      <div
        className="absolute bg-[#28292F] rounded-[16px] transition-all duration-300 ease-in-out shadow-[0_0_25px_12px_rgba(0,0,0,0.7)]"
        style={{
          ...indicatorStyle,
          height: 'calc(100% - 16px)', // Same height as animation rectangle
          top: '8px', // Same vertical positioning
        }} 
      />
      
      <div className="relative flex h-full">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            ref={(el) => (tabRefs.current[tab.id] = el)}
            className="relative flex-1 flex items-center justify-center cursor-pointer h-full overflow-hidden rounded-[16px] mx-2"
            onClick={() => setActiveTab(tab.id)}
            onMouseEnter={() => setHoverTab(tab.id)}
            onMouseLeave={() => setHoverTab(null)}
          >
            {/* Hover effect - only show for non-active tabs */}
            {activeTab !== tab.id && (
              <div
                className={`absolute inset-0 bg-[linear-gradient(90deg,#272728_49%,#96BEE7_100%)] rounded-[16px] transition-transform duration-300 ease-in-out ${
                  hoverTab === tab.id 
                    ? "translate-x-0" 
                    : "-translate-x-full"
                }`}
                style={{ opacity: 0.15 }}
              />
            )}
            
            {/* Tab text - properly center aligned */}
            <span
              className={`relative z-10 transition-colors duration-200 text-[18px] font-medium text-center w-full ${
                activeTab === tab.id
                  ? "text-white"
                  : "text-gray-400"
              }`}
            >
              {tab.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TabBar;