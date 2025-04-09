import React from 'react';
import { IoIosNotificationsOutline } from "react-icons/io";

const Navbar = () => {
    return (
        <div>
            <div className='flex justify-between items-center p-5 pl-20 pr-20'>
                <div>
                    <h1 className='text-2xl'><span className='text-[#003EA4]'>Auction</span><span className='text-[#FFD337] font-bold'>Gallary</span></h1>
                </div>
                <div>
                    <ul className='flex gap-15 text-xl'>
                        <li><a href="">Home</a></li>
                        <li><a href="">Auctions</a></li>
                        <li><a href="">Categories</a></li>
                        <li><a href="">How to works</a></li>
                    </ul>
                </div>
                <div className='flex gap-5 items-center'>
                    
                
                <div className="relative w-10 h-10 flex items-center justify-center bg-[#EBF0F5]  p-2 rounded-3xl">
      <IoIosNotificationsOutline size={30} />
      <span className="absolute -top-0.5 -right-0.5 bg-[#0B3E61] text-white text-xs font- rounded-full w-4 h-4 flex items-center justify-center">
        9
      </span>
    </div>
                <div>
                
<div className="avatar">
  <div className="w-10 rounded-full bg-[#EBF0F5]">
    <img src="https://i.ibb.co.com/1fHtcJPP/photo-2025-04-10-00-33-07-removebg-preview.png" />
  </div>
</div>
                </div>

                </div>
            </div>
        </div>
    );
};

export default Navbar;