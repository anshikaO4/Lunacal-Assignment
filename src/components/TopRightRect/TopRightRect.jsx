import React, { useState, useRef, useEffect } from "react";
import TabBar from "./TabBar";
import ContentArea from "./ContentArea";
import QuestionMark from "./QuestionMark";
import RectanglesGrid from "./RectanglesGrid";

function TopRightRect() {
  const [activeTab, setActiveTab] = useState("about");
  const tabRefs = useRef({});
  const [indicatorStyle, setIndicatorStyle] = useState({});

  // Update indicator position when active tab changes
  useEffect(() => {
    const activeElement = tabRefs.current[activeTab];
    if (activeElement) {
      const { offsetLeft, offsetWidth } = activeElement;
      setIndicatorStyle({
        left: offsetLeft,
        width: offsetWidth,
        opacity: 1
      });
    }
  }, [activeTab]);

  const tabs = [
    { id: "about", label: "About Me" },
    { id: "experiences", label: "Experiences" },
    { id: "recommended", label: "Recommended" }
  ];

  return (
    <div className="flex-1 bg-[#363C43] rounded-[18px] p-4 shadow-[4px_4px_8px_0_rgba(0,0,0,0.7)] relative">
      <QuestionMark />
      <RectanglesGrid />
      
      <TabBar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabs}
        tabRefs={tabRefs}
        indicatorStyle={indicatorStyle}
      />

      <ContentArea activeTab={activeTab} />
    </div>
  );
}

export default TopRightRect;