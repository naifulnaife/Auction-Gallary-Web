import React from 'react';

const Footer = () => {
    return (
        <div className='text-center pt-30 pb-30 space-y-3'>
             <div>
                <h1 className='text-2xl'><span className='text-[#003EA4]'>Auction</span><span className='text-[#FFD337] font-bold'>Gallary</span></h1>
            </div>
            <div className='flex gap-2 justify-center text-lg'>
                <h1>Bid.</h1>
                <h1>Win.</h1>
                <h1>Own.</h1>
            </div>
            <div className='flex gap-10 justify-center'>
                <p><a href="">Home</a></p>
                <p><a href="">Auctions</a></p>
                <p><a href="">Categories</a></p>
                <p><a href="">How to works</a></p>
            </div>
            <p>© 2025 AuctionHub. All rights reserved.</p>
        </div>
    );
};

export default Footer;