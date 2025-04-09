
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
        <img src={auction.image} alt={auction.name} className="w-20 h-20 rounded object-cover" />
        <span className="text-center text-[#0E2954]">{auction.title}</span>
      </td>
      <td className="px-20 text-center text-[#0E2954]">{auction.currentBidPrice}</td>
      <td className="px-20 text-center text-[#0E2954]">{auction.timeLeft}</td>
      <td className="px-20 text-center">
        
         <button
          onClick={() => handleBoth(auction)}
          className={`transition ${isFavorite ? 'cursor-not-allowed text-gray-400' : 'cursor-pointer'}`}
          disabled={isFavorite}
        >
          {isFavorite ? ( 
            <FaHeart size={18} className="text-red-500" />  
          ) : (
            <FaRegHeart size={18} className="text-[#0E2954]" /> 
          )}
        </button> 
      </td>
    </tr>


        
    );
};

export default Auction;