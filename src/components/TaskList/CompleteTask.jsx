import React from 'react'

const CompleteTask = ({data}) => {
return (
  <div
    className="flex-shrink-0 h-full w-[300px] p-5 
               bg-gradient-to-br from-blue-200/80 via-sky-100/70 to-teal-500/40 
               rounded-2xl shadow-md backdrop-blur-md border border-white/30
               hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] hover:scale-[1.02] 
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

    {/* Action Button */}
    <div className="mt-6">
      <button
       className="px-5 py-2 rounded-xl font-medium text-white 
    bg-gradient-to-r from-emerald-500 to-green-700/70 
    backdrop-blur-md border border-white/20 shadow-md 
    hover:scale-105 transition-all duration-300 ease-out 
    glow-red"
      >
      Completed
      </button>
    </div>
  </div>
);

}

export default CompleteTask