import React from 'react';
import { IoIosNotificationsOutline } from "react-icons/io";

const Navbar = () => {
    return (
        <div>
            <div className='flex justify-between items-center p-5 pl-20 pr-20'>
                <div>
                    <h1 className='text-xl'><span className='text-[#003EA4]'>Auction</span><span className='text-[#FFD337] font-bold'>Gallary</span></h1>
                </div>
                <div>
                    <ul className='flex gap-10'>
                        <li>Home</li>
                        <li>Auctions</li>
                        <li>Categories</li>
                        <li>How to works</li>
                    </ul>
                </div>
                <div className='flex gap-2 items-center'>
                    
                <div>
                <IoIosNotificationsOutline size={30} />
                </div>
                <div>
                
<div className="avatar">
  <div className="w-10 rounded-full">
    <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
  </div>
</div>
                </div>

                </div>
            </div>
        </div>
    );
};

export default Navbar;