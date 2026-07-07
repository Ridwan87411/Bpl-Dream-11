import React from 'react';
import dollarImg from '../../assets/dollar 1.png'

const Navbar = ({ Coins }) => {
    return (
        <div className="navbar bg-base-100 shadow-sm container mx-auto">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="flex-none">
    <button className="flex justify-between items-center gap-2 font-bold text-xl ">
        {Coins} Coins
      <img src={dollarImg} alt="icon" className="w-6 h-6" />
    </button>
  </div>
</div>
    );
};

export default Navbar;