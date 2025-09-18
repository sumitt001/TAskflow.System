import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const [newTask, setNewTask] = useState({})

    const submitHandler = (e) => {
    e.preventDefault();

    // Create the new task object directly
    const task = {
        taskTitle,
        taskDescription,
        taskDate,
        category,
        active: false,
        newTask: true,
        failed: false,
        completed: false
    };

    // Create a new userData array immutably
    const updatedUserData = userData.map((elem) => {
        if (asignTo === elem.firstName) {
            return {
                ...elem,
                tasks: [...elem.tasks, task],
                taskCounts: {
                    ...elem.taskCounts,
                    newTask: elem.taskCounts.newTask + 1
                }
            };
        }
        return elem;
    });

    setUserData(updatedUserData);

    setTaskTitle('');
    setCategory('');
    setAsignTo('');
    setTaskDate('');
    setTaskDescription('');
};

   return (
  <div className="p-6 mt-6 rounded-lg 
                  bg-transparent border border-gray-600/30 
                  shadow-md backdrop-blur-md">
    <form
      onSubmit={(e) => submitHandler(e)}
      className="flex flex-wrap w-full items-start justify-between"
    >
      {/* Left Section */}
      <div className="w-1/2">
        <div>
          <h3 className="text-sm text-peach-200 mb-1">Task Title</h3>
          <input
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className="text-sm py-2 px-3 w-4/5 rounded-md outline-none
                       bg-black/30 text-peach-100
                       border border-gray-500/50
                       focus:border-peach-400 focus:ring-1 focus:ring-peach-400 transition"
            type="text"
            placeholder="Make a UI design"
          />
        </div>

        <div>
          <h3 className="text-sm text-peach-200 mb-1">Date</h3>
          <input
            value={taskDate}
            onChange={(e) => setTaskDate(e.target.value)}
            className="text-sm py-2 px-3 w-4/5 rounded-md outline-none
                       bg-black/30 text-peach-100
                       border border-gray-500/50
                       focus:border-peach-400 focus:ring-1 focus:ring-peach-400 transition"
            type="date"
          />
        </div>

        <div>
          <h3 className="text-sm text-peach-200 mb-1">Assign to</h3>
          <input
            value={asignTo}
            onChange={(e) => setAsignTo(e.target.value)}
            className="text-sm py-2 px-3 w-4/5 rounded-md outline-none
                       bg-black/30 text-peach-100
                       border border-gray-500/50
                       focus:border-peach-400 focus:ring-1 focus:ring-peach-400 transition"
            type="text"
            placeholder="employee name"
          />
        </div>

        <div>
          <h3 className="text-sm text-peach-200 mb-1">Category</h3>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="text-sm py-2 px-3 w-4/5 rounded-md outline-none
                       bg-black/30 text-peach-100
                       border border-gray-500/50
                       focus:border-peach-400 focus:ring-1 focus:ring-peach-400 transition"
            type="text"
            placeholder="design, dev, etc"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="w-2/5 flex flex-col items-start">
        <h3 className="text-sm text-peach-200 mb-1">Description</h3>
        <textarea
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
          className="w-full h-44 text-sm py-2 px-3 rounded-md outline-none
                     bg-black/30 text-peach-100
                     border border-gray-500/50
                     focus:border-peach-400 focus:ring-1 focus:ring-peach-400 transition"
        ></textarea>

 <button
  className="mt-4 w-full py-3 px-5 text-sm font-semibold rounded-xl
             bg-gradient-to-r from-[#d97706]/90 via-[#f97316]/120 to-[#ea580c]/100
             text-white shadow-lg hover:shadow-[0_0_25px_rgba(16,185,129,0.8)]
             hover:scale-[1.05] active:scale-95 active:shadow-inner
             transition-all duration-300 border border-white/20 tracking-wide
             animate-pulse"
>
  🌟 Create Task
</button>

      </div>
    </form>
  </div>
)




}
export default CreateTask;