import { useState } from 'react'

import './App.css'
import Navbar from './assets/Components/Navbar/Navbar'
import Banner from './assets/Components/Banner/Banner'
import Footer from './assets/Components/Footer/Footer'
import Auction from './assets/Components/Auction/Auction'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Auction></Auction>
      <Footer></Footer>

    </>
  )
}

export default App
