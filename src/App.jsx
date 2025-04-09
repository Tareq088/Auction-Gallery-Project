import { useState } from 'react'

import './App.css'
import Navbar from './assets/Components/Navbar/Navbar'
import Banner from './assets/Components/Banner/Banner'
import Footer from './assets/Components/Footer/Footer'

import AuctionPart from './assets/Components/AuctionPart/AuctionPart'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <AuctionPart></AuctionPart>
      <Footer></Footer>

    </>
  )
}

export default App
