import React, { useEffect, useState } from 'react';
import Auction from '../Auction/Auction';

const Auctions = ({handleItem,handleTotalPrice,favoriteIds}) => {
    const [auctions,setAuctions] = useState([]);

    useEffect(()=>{
        fetch("auctions.json")
            .then(res => res.json())
            .then(data => setAuctions(data))
    },[]);
    console.log(auctions);

    return (
        <div>
            
            <div>
            <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="text-left border-gray-300 border-b">
              <th className="py-5">Items</th>
              <th className="py-5 px-20 text-center font-medium">Current Bid</th>
              <th className="py-5 px-20 text-center font-medium">Time Left</th>
              <th className="py-5 px-20 text-center font-medium">Bid Now</th>
            </tr>
          </thead>
          <tbody>
                {
                    auctions.map((auction)=>(
                    <Auction key={auction.id} auction={auction} handleItem={handleItem} handleTotalPrice={handleTotalPrice} favoriteIds={favoriteIds}></Auction>))
                }
                </tbody>
                </table>
            </div>
        </div>
        </div>

    );
};

export default Auctions;