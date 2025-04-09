import React from 'react';



const Cover = () => {
    return (
        
        <div
            className="relative h-[730px] w-full bg-cover bg-right"
            style={{ backgroundImage: 'url(https://i.ibb.co.com/nML3DGFg/Banner-min.jpg)',backgroundSize: '140%',transform: 'rotateY(180deg)' }}
        >
            <div style={{transform: 'rotateY(180deg)'}}>
            <div className=' text-white pl-20 space-y-5'>
            <h1 className='text-5xl pt-50'>Bid on Unique Items from <br/><span className='block mt-3'>Around the World</span></h1>
            <p className="text-gray-300">Discover rare collectibles, luxury goods, and vintage <br />treasures in our curated auctions</p>
            <button className='btn rounded-3xl font-medium'>Explore Auctions</button>
            </div>
            </div>


            
        </div>
    );
};

export default Cover;