import React from "react";

function QuestionMark() {
  return (
    <div className="absolute top-5 left-3 w-6 h-6 flex items-center justify-center cursor-pointer rounded-full border border-white">
      <span className="text-white font-bold text-lg">?</span>
    </div>
  );
}

export default QuestionMark;