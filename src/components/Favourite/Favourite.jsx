
import { FaXmark } from "react-icons/fa6";

const Favourite = ({item,index,handleClickRemoveFav}) => {
    
    

    return (
        <div>
            
            {index !== 0 && (
                <hr className="border-t border-gray-300 mb-2 w-full" />
            )}
            <div className='relative flex gap-2 p-3 items-center'>
                <div className=' w-12 h-12 flex-shrink-0'>
                    <img className='w-full h-full object-cover rounded' src={item.image} alt="" />
                </div>
                <div className='text-sm w-full'>
                    <div className='flex items-center'>
                    <h1 className='pr-6'>{item.title}</h1>
                    
                    <button className='absolute top-5 right-2' onClick={()=>handleClickRemoveFav(item)}><FaXmark /></button>
                    
                    </div>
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