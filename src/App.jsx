
import { useState } from 'react'
import './App.css'
import Auctions from './components/Auctions/Auctions'
import Cover from './components/Cover/Cover'
import Favourite from './components/Favourite/Favourite'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import { FaRegHeart } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {

  const [favorite,setFavorite] = useState([]);
  const [totalPrice,setTotalPrice] = useState(0);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const handleItem = (item) =>{
    setFavorite([...favorite,item]);
    setFavoriteIds([...favoriteIds, item.id]);
    toast.success(`Item Added to your Favorite Lists`);
  }

  
  const handleTotalPrice = ({ currentBidPrice}) => {
    
    const numericPrice = Number(currentBidPrice.replace(/[^0-9.-]+/g, ''));
  
    if (!isNaN(numericPrice)) {
      const updatedTotal = totalPrice + numericPrice;
      setTotalPrice(updatedTotal);
    }
    
  }
  const handleClickRemoveFav=({id,currentBidPrice,title})=>{
    handleRemoveFavorite(id,currentBidPrice,title);
    
  }

  const handleRemoveFavorite=(id,currentBidPrice)=>{
    const remainingFavorite = favorite.filter((item)=>item.id !==id);
      setFavorite(remainingFavorite);
      
      const updatedIds = favoriteIds.filter((favId) => favId !== id);
  setFavoriteIds(updatedIds);

      const numericPrice = Number(currentBidPrice.replace(/[^0-9.-]+/g, ''));
  
    if (!isNaN(numericPrice)) {
      const updatedTotal = totalPrice - numericPrice;
      setTotalPrice(updatedTotal);
    }
    toast.info(`Item Removed From Favorites!`);

    
  }

  


  return (
    <>
      <Navbar></Navbar>
      <Cover></Cover>
      
      <div>
      <ToastContainer position="top-right" autoClose={1500} />
    </div>
    

    

      <div className='pl-20 pt-30 bg-[#EBF0F5]'>
            <h1 className='text-2xl py-2 text-[#0E2954] font-medium'>Active Auctions</h1>
            <p>Discover and bid on extraordinary items</p>
        </div>

      <div className='container pl-20 pr-20 pt-5 pb-20 flex gap-5 bg-[#EBF0F5] max-w-full items-start'>
      
        <div className="left-container w-[75%] bg-white p-5
         rounded-lg">
        <Auctions handleItem={handleItem} handleTotalPrice={handleTotalPrice} favoriteIds={favoriteIds}></Auctions>
      
        </div>
        <div className="right-container w-[25%] bg-white p-5 rounded-lg self-start">
            <div className="flex items-center gap-2 mb-4 text-2xl font-medium justify-center text-[#0E2954]">
                    <FaRegHeart /> Favorite Items
                  </div>
                  <hr className="border-t border-gray-300 mb-2 w-full" />
            
                  {
                    favorite.length === 0 ? (
                      <div className="text-gray-500 mb-8 text-center">
                    <p className="text-black text-lg py-2">No favorites yet</p>
                    <p className="text-sm">Click the heart icon on any item to add it to your favorites</p>
                  </div>
                    ):(


                    <div>
                      {
                        favorite.map((item,index)=><Favourite key={index} item={item} index={index} handleClickRemoveFav={handleClickRemoveFav}></Favourite>)
                      }
                    </div>
                    )
                  }

            
                  <div className="border-t pt-4 flex justify-between items-center border-gray-300 font-medium text-xl">
                    <span>Total bids Amount</span>
                    <span className="text-xl">${totalPrice}</span>
                  </div>
        </div>
      </div>

      <Footer></Footer>
    </>
  )
}

export default App
