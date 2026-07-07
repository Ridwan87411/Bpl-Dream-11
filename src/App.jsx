
import { Suspense } from 'react'
import './App.css'
import Banner from './componentes/homepage/Banner/Banner'
import Player from './componentes/homepage/players/Player'

import Navbar from './componentes/navbar/Navbar'
import { useState } from 'react'

const fetchPlayer = async () => {
  const res = await fetch("/data.json")
  return res.json();
}

function App() {
  const playerPromise = fetchPlayer();

  const [Coins, setCoins] = useState(10000000);

  return (
    <>
    
    <Navbar Coins={Coins} />
    <Banner />
    <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
      <Player playerPromise={playerPromise} setCoins={setCoins} Coins={Coins}/>
    </Suspense>
    </>
      
  )
}

export default App
