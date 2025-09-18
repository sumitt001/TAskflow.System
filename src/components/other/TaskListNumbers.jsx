import React from 'react'

const TaskListNumbers = ({data}) => {

   return (
  <div className="flex justify-between gap-5 mt-10 w-screen overflow-hidden">
    {/* New Task */}
    <div className="rounded-2xl w-[45%] py-6 px-9 
                    bg-gradient-to-r from-pink-100/80 via-rose-200/80 to-rose-300/80
                    backdrop-blur-md shadow-md border border-white/30
                    hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(244,114,182,0.6)]
                    transition-all duration-300">
      <h2 className="text-3xl font-extrabold text-rose-600 drop-shadow-sm">
        {data.taskCounts.newTask}
      </h2>
      <h3 className="text-lg mt-1 font-medium text-gray-700">New Task</h3>
    </div>

    {/* Completed Task */}
    <div className="rounded-2xl w-[45%] py-6 px-9 
                    bg-gradient-to-r from-green-100/80 via-emerald-200/80 to-teal-200/80
                    backdrop-blur-md shadow-md border border-white/30
                    hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(16,185,129,0.6)]
                    transition-all duration-300">
      <h2 className="text-3xl font-extrabold text-emerald-600 drop-shadow-sm">
        {data.taskCounts.completed}
      </h2>
      <h3 className="text-lg mt-1 font-medium text-gray-700">Completed Task</h3>
    </div>

    {/* Active Task */}
    <div className="rounded-2xl w-[45%] py-6 px-9 
                    bg-gradient-to-r from-yellow-100/80 via-amber-200/80 to-orange-200/80
                    backdrop-blur-md shadow-md border border-white/30
                    hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(251,191,36,0.6)]
                    transition-all duration-300">
      <h2 className="text-3xl font-extrabold text-amber-600 drop-shadow-sm">
        {data.taskCounts.active}
      </h2>
      <h3 className="text-lg mt-1 font-medium text-gray-700">Accepted Task</h3>
    </div>

    {/* Failed Task */}
    <div className="rounded-2xl w-[45%] py-6 px-9 
                    bg-gradient-to-r from-red-100/80 via-rose-200/80 to-pink-200/80
                    backdrop-blur-md shadow-md border border-white/30
                    hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(239,68,68,0.6)]
                    transition-all duration-300">
      <h2 className="text-3xl font-extrabold text-red-600 drop-shadow-sm">
        {data.taskCounts.failed}
      </h2>
      <h3 className="text-lg mt-1 font-medium text-gray-700">Failed Task</h3>
    </div>
  </div>
);



}

export default TaskListNumbers