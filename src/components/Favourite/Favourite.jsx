import React from 'react';
import { FaRegHeart } from 'react-icons/fa';

const Favourite = () => {
    return (
        <div>

            <div className="flex items-center gap-2 mb-4 font-semibold text-lg justify-center">
        <FaRegHeart /> Favorite Items
      </div>
      <hr className="border-t border-gray-300 mb-6 w-full" />

      <div className="text-gray-500 mb-8 text-center">
        <p className="font-medium">No favorites yet</p>
        <p className="text-sm">Click the heart icon on any item to add it to your favorites</p>
      </div>

      <div className="border-t pt-4 flex justify-between items-center border-gray-300 font-semibold">
        <span>Total bids Amount</span>
        <span className="text-xl">$0</span>
      </div>

        </div>
    );
};

export default Favourite;