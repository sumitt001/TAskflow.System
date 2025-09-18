import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

 return (
    <div
      className="p-6 mt-10 bg-smooth 
        backdrop-blur-xl border border-white/10 
        rounded-2xl h-80 shadow-2xl overflow-auto"
    >
      {/* Header */}
      <div
        className="py-6 px-6 grid grid-cols-5 items-center text-center 
        rounded-xl border border-white/20 shadow-xl 
        font-semibold tracking-wide top-0 z-10 
        backdrop-blur-xl relative overflow-hidden
        before:absolute before:inset-0 before:rounded-xl 
        before:bg-gradient-to-b before:from-[#6e3b3b]/30 before:to-transparent"
      >
        {["Employee", "New Task", "Active Task", "Completed", "Failed"].map(
          (title, idx) => (
            <h2
              key={idx}
              className="text-xl font-extrabold tracking-wide 
              bg-gradient-to-r from-[#e6d0cb] via-[#f0e6e3] to-[#d1b6ac] 
              bg-clip-text text-transparent drop-shadow-lg"
            >
              {title}
            </h2>
          )
        )}
      </div>

      {/* Rows */}
      <div className="space-y-2">
        {userData.map((elem, idx) => (
          <div
            key={idx}
            className="py-3 px-6 grid grid-cols-5 items-center text-center rounded-xl 
            bg-black/30 border border-white/10 
            shadow-md hover:shadow-xl hover:border-[#e6d0cb]/40 
            transition-all duration-300 hover:scale-[1.02] mt-4"
          >
            {/* Employee Name */}
            <h2 className="text-[#f0e6e3] font-bold text-lg tracking-wide">
              {elem.firstName}
            </h2>

            {/* New Task */}
            <h3 className="px-3 py-1 rounded-xl text-sm font-medium 
              bg-amber-500/20 border border-amber-400/40 
              text-amber-300 shadow-sm justify-self-center">
              {elem.taskCounts.newTask}
            </h3>

            {/* Active */}
            <h5 className="px-3 py-1 rounded-xl text-sm font-medium 
              bg-emerald-500/20 border border-emerald-400/40 
              text-emerald-300 shadow-sm justify-self-center">
              {elem.taskCounts.active}
            </h5>

            {/* Completed */}
            <h5 className="px-3 py-1 rounded-xl text-sm font-medium 
              bg-cyan-500/20 border border-cyan-400/40 
              text-cyan-300 shadow-sm justify-self-center">
              {elem.taskCounts.completed}
            </h5>

            {/* Failed */}
            <h5 className="px-3 py-1 rounded-xl text-sm font-medium 
              bg-red-600/20 border border-red-500/40 
              text-red-300 shadow-sm justify-self-center">
              {elem.taskCounts.failed}
            </h5>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTask;
