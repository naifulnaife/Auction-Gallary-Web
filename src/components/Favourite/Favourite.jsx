import React from 'react';

const Favourite = ({item}) => {
    return (
        <div>
            <div className='flex gap-2 p-3 items-center'>
                <div>
                    <img className='w-12 h-12' src={item.image} alt="" />
                </div>
                <div className='text-sm'>
                    <h1>{item.title}</h1>
                    <div className='flex gap-5'>
                    <h1>{item.currentBidPrice}</h1>
                    <h1>Bids: {item.bidsCount}</h1>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Favourite;