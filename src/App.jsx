
import { useState } from 'react'
import './App.css'
import Auctions from './components/Auctions/Auctions'
import Cover from './components/Cover/Cover'
import Favourite from './components/Favourite/Favourite'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import { FaRegHeart } from 'react-icons/fa';

function App() {

  const [favorite,setFavorite] = useState([]);

  const handleItem = (item) =>{
    setFavorite([...favorite,item]);
  }


  return (
    <>
      <Navbar></Navbar>
      <Cover></Cover>
      
      
      

      <div className='pl-20 pt-30 bg-[#DCE5F3]'>
            <h1 className='text-2xl'>Active Auctions</h1>
            <p>Discover and bid on extraordinary items</p>
        </div>

      <div className='container pl-20 pr-20 pt-5 pb-20 flex gap-5 bg-[#DCE5F3] max-w-full items-start'>
      
        <div className="left-container w-[80%] bg-white p-5
         rounded-lg">
        <Auctions handleItem={handleItem}></Auctions>
      
        </div>
        <div className="right-container w-[20%] bg-white p-5 rounded-lg self-start">
            <div className="flex items-center gap-2 mb-4 font-semibold text-lg justify-center">
                    <FaRegHeart /> Favorite Items
                  </div>
                  <hr className="border-t border-gray-300 mb-6 w-full" />
            
                  <div className="text-gray-500 mb-8 text-center">
                    <p className="font-medium">No favorites yet</p>
                    <p className="text-sm">Click the heart icon on any item to add it to your favorites</p>
                  </div>


                    <div>
                      {
                        favorite.map((item)=><Favourite item={item}></Favourite>)
                      }
                    </div>

            
                  <div className="border-t pt-4 flex justify-between items-center border-gray-300 font-semibold">
                    <span>Total bids Amount</span>
                    <span className="text-xl">$0</span>
                  </div>
        </div>
      </div>

      <Footer></Footer>
    </>
  )
}

export default App
