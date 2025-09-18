import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/localStorage'

const Header = (props) => {
  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    props.changeUser("");
  };

  // Determine the username
  let username = "Admin";
  if (props.data && props.data.firstName) {
    username = props.data.firstName;
  }
return (
  <div className="flex items-center justify-between px-6 py-4 
    rounded-xl
    bg-gradient-to-r  from-[#ffa94d]/90 to-[#ffd7ba]/90



    backdrop-blur-md shadow-lg border border-white/10"
  >
    {/* Greeting */}
    <h1 className="text-2xl font-medium text-[#f0e6e3]">
      Hello <br />
      <span className="text-3xl font-extrabold bg-gradient-to-r from-rose-500/70 to-red-700/70 
     
  bg-clip-text text-transparent drop-shadow-lg
  transition-all duration-300 ease-in-out
  hover:scale-105 hover:drop-shadow-[0_0_15px_rgba(255,111,97,0.7)]
  hover:from-rose-500/70 hover:via-[#ff7f7f] hover:to-red-700/70 
  active:scale-95"

      >
        {username} 👋
      </span>
    </h1>

    {/* Log Out button */}
    <button
      onClick={logOutUser}
      className="bg-gradient-to-r  from-[#ac7e7e] to-[#c05656]
        text-[#f0e6e3] text-base font-semibold px-6 py-2 
        rounded-xl shadow-md border border-[#e6d0cb]/20
        hover:scale-105 hover:shadow-[0_0_25px_rgba(255,190,150,0.6)] 
        hover:from-[#ac7e7e] hover:to-[#c05656]
        transition-all duration-300 animate-glow"
    >
      Log Out
    </button>
  </div>
);

};

export default Header;

