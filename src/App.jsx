
import './App.css'
import Auctions from './components/Auctions/Auctions'
import Cover from './components/Cover/Cover'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'

function App() {


  return (
    <>
      <Navbar></Navbar>
      <Cover></Cover>
      <Auctions></Auctions>

      <div className='pl-20 pt-30'>
            <h1 className='text-2xl'>Active Auctions</h1>
            <p>Discover and bid on extraordinary items</p>
        </div>

      <div className='container pl-20 pt-30 flex'>
      
        <div className="left-container w-[80%] bg-white p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-1">Active Auctions</h2>
      <p className="text-gray-500 mb-4">Discover and bid on extraordinary items</p>

      <table className="table w-full">
        <thead>
          <tr className="text-left text-gray-500 border-b">
            <th>Items</th>
            <th>Current Bid</th>
            <th>Time Left</th>
            <th>Bid Now</th>
          </tr>
        </thead>
        
          </table>
        </div>
        <div className="right-container w-[20%]">
            
        </div>
      </div>

      <Footer></Footer>
    </>
  )
}

export default App
