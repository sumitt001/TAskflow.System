import React from 'react'

const FailedTask = () => {
return (
  <div
    className="flex-shrink-0 h-full w-[300px] p-5 
               bg-gradient-to-br from-yellow-200 via-amber-100 to-teal-500/40 
               rounded-2xl shadow-md backdrop-blur-md border border-white/30
               hover:shadow-[0_0_20px_rgba(251,191,36,0.6)] hover:scale-[1.02]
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
      <h4 className="text-xs text-gray-700 font-medium">{data.taskDate}</h4>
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
        className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white 
                   rounded-lg font-medium py-2 px-3 text-sm shadow-md
                   hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] 
                   hover:scale-[1.03] transition-all duration-300"
      >
        ❌ Failed
      </button>
    </div>
  </div>
);

}

export default FailedTask