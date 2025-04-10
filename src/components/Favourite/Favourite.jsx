
import { FaXmark } from "react-icons/fa6";

const Favourite = ({item,index,handleClickRemoveFav}) => {
    
    

    return (
        <div>
            
            {index !== 0 && (
                <hr className="border-t border-gray-300 mb-1.75 w-full" />
            )}
            <div className='relative flex items-center gap-2 p-3'>
                <div className=' w-20 h-20 flex-shrink-0'>
                    <img className='w-full h-full object-cover rounded' src={item.image} alt="" />
                </div>
                <div className='text-sm w-full'>
                    <div className='flex items-center'>
                    <h1 className='pr-6 pb-3'>{item.title}</h1>
                    
                    <button className='absolute top-4 right-2 cursor-pointer' onClick={()=>handleClickRemoveFav(item)}><FaXmark size={15} /></button>
                    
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