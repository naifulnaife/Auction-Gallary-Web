import React from 'react';
import bannerImg from '../../assets/assets/Banner-min.jpg';


const Cover = () => {
    return (
        
        <div
            className="h-[650px] w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${bannerImg})` }}
        >
            <div className=' text-white pl-20 space-y-5'>
            <h1 className='text-5xl pt-50'>Bid on Unique Items from <br/><span className='block mt-3'>Around the World</span></h1>
            <p>Discover rare collectibles, luxury goods, and vintage <br />treasures in our curated auctions</p>
            <button className='btn rounded-3xl'>Explore Auctions</button>
            </div>


            
        </div>
    );
};

export default Cover;