
import { FaRegHeart,FaHeart } from 'react-icons/fa';

const Auction = ({auction,handleItem,handleTotalPrice,favoriteIds}) => {
  // const [isFavorite, setIsFavorite] = useState(false);
  const isFavorite = favoriteIds.includes(auction.id);
  const handleBoth = (auction) => {
    handleItem(auction);
    handleTotalPrice(auction);
    
  };
    return (
        
            
            <tr className="border-b last:border-b-0 hover:bg-gray-50 transition border-gray-300">
      <td className="flex items-center gap-4 py-4">
        <img src={auction.image} alt={auction.name} className="w-12 h-12 rounded object-cover" />
        <span className="text-center">{auction.title}</span>
      </td>
      <td className="px-20 text-center">{auction.currentBidPrice}</td>
      <td className="px-20 text-center">{auction.timeLeft}</td>
      <td className="px-20 text-center">
        
         <button
          onClick={() => handleBoth(auction)}
          className={`transition ${isFavorite ? 'cursor-not-allowed text-gray-400' : 'cursor-pointer'}`}
          disabled={isFavorite}
        >
          {isFavorite ? ( 
            <FaHeart size={18} className="text-red-500" />  
          ) : (
            <FaRegHeart size={18} className="text-gray-500" /> 
          )}
        </button> 
      </td>
    </tr>


        
    );
};

export default Auction;