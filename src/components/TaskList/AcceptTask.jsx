import React from "react";

const AcceptTask = ({ data }) => {
  console.log();
  return (
    <div
      className="flex-shrink-0 h-full w-[300px] p-5 
                  bg-gradient-to-br from-rose-200/80 via-pink-100/70 to-teal-500/40 
                  rounded-2xl shadow-md backdrop-blur-md border border-white/30
                  hover:shadow-[0_0_20px_rgba(244,114,182,0.5)] hover:scale-[1.02] 
                  transition-all duration-300"
    >
      {/* Category + Date */}
      <div className="flex justify-between items-center">
        <h3 className="bg-gradient-to-r from-[#2c1a1a]/70 via-[#3a1f1f]/70 to-[#2c1a1a]/70 
    backdrop-blur-sm border border-white/10 
    text-white px-3 py-1 rounded-md text-xs font-medium shadow-sm 
    transition-all duration-300 hover:scale-105">
          {data.category}
        </h3>
        <h4 className="text-xs text-gray-600 font-medium">{data.taskDate}</h4>
      </div>

      {/* Title */}
      <h2 className="mt-5 text-xl font-semibold text-gray-800 tracking-wide">
        {data.taskTitle}
      </h2>

      {/* Description */}
      <p className="text-sm mt-3 text-gray-700 leading-relaxed">
        {data.taskDescription}
      </p>

      {/* Action Buttons */}
      <div className="flex justify-between mt-6 gap-4">
        <button
          className="px-5 py-2 rounded-xl font-medium text-white 
    bg-gradient-to-r from-cyan-400/70 to-blue-600/70 
    backdrop-blur-md border border-white/20 shadow-md 
    hover:scale-105 transition-all duration-300 ease-out 
    glow-cyan"
        >
          Mark as Completed
        </button>

        <button
          className="px-5 py-2 rounded-xl font-medium text-white 
    bg-gradient-to-r from-rose-500/70 to-red-700/70 
    backdrop-blur-md border border-white/20 shadow-md 
    hover:scale-105 transition-all duration-300 ease-out 
    glow-red"
        >
          Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
