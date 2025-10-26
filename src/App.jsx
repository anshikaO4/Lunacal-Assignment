import React from "react";
import LeftRect from "./components/LeftRect";
import TopRightRect from "./components/TopRightRect/TopRightRect.jsx";
import BottomRightRect from "./components/BottomRightRect/BottomRightRect.jsx";
import Divider from "./components/Divider";

function App() {
  return (
    <div className="flex p-4 bg-[linear-gradient(0deg,#373E44_0%,#191B1F_100%)] min-h-screen box-border gap-6">
      {/* Left rectangle */}
      <LeftRect />

      {/* Right side container */}
      <div
        className="w-1/2 flex flex-col gap-3 ml-6"
        style={{ height: 'calc(100vh - 32px)' }} // accounting for 16px top + bottom padding
      >
        <TopRightRect />
        <Divider />
        <BottomRightRect />
        <Divider />
      </div>
    </div>
  );
}

export default App;
