
import './App.css'
import Auctions from './components/Auctions/Auctions'
import Cover from './components/Cover/Cover'
import Favourite from './components/Favourite/Favourite'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'

function App() {


  return (
    <>
      <Navbar></Navbar>
      <Cover></Cover>
      
      
      

      <div className='pl-20 pt-30 bg-[#DCE5F3]'>
            <h1 className='text-2xl'>Active Auctions</h1>
            <p>Discover and bid on extraordinary items</p>
        </div>

      <div className='container pl-20 pr-20 pt-5 pb-20 flex gap-5 bg-[#DCE5F3] max-w-full'>
      
        <div className="left-container w-[80%] bg-white p-5
         rounded-lg">
        <Auctions></Auctions>
      
        </div>
        <div className="right-container w-[20%] bg-white p-5 rounded-lg">
            <Favourite></Favourite>
        </div>
      </div>

      <Footer></Footer>
    </>
  )
}

export default App
