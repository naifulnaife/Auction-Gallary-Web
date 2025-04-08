import React from 'react';
import { FaRegHeart } from 'react-icons/fa';

const Auction = ({auction,handleItem}) => {
    return (
        
            
            <tr className="border-b last:border-b-0 hover:bg-gray-50 transition border-gray-300">
      <td className="flex items-center gap-4 py-4">
        <img src={auction.image} alt={auction.name} className="w-12 h-12 rounded object-cover" />
        <span className="text-center">{auction.title}</span>
      </td>
      <td className="px-20 text-center">{auction.currentBidPrice}</td>
      <td className="px-20 text-center">{auction.timeLeft}</td>
      <td className="px-20 text-center">
        <button onClick={()=>handleItem(auction)} className="hover:text-red-500 transition">
          <FaRegHeart size={18} />
        </button>
      </td>
    </tr>


        
    );
};

export default Auction;