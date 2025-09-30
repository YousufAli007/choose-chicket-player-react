 import  { Toaster } from 'react-hot-toast';
import { Suspense, useState } from 'react';
import './App.css'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers';

import Naveber from './components/Navber/Naveber';
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers';
 

 const fetchPlayers =async ()=>{
  const res =await fetch('/player.json')
  return res.json()
 }
 const availablePlayers =fetchPlayers()

function App() {
 

  const [toggle , setToggle] =useState(true);

  const [toggleCoine, setToggleCoine]=useState(50000000);

  const [purchasePlayer, setPurchasePlayer]=useState([])
  console.log(purchasePlayer);
  
  const handelromve=(removePlayer)=>{
    const handelSelectedPlayer = purchasePlayer.filter(rePlayer => rePlayer.name !==removePlayer.name)
    setPurchasePlayer(handelSelectedPlayer)
    setToggleCoine(toggleCoine +removePlayer.price)
  }

  return (
    <>
   <Naveber toggleCoine={toggleCoine}></Naveber>
   
    <div className='mt-3 flex  justify-between items-center max-w-[1280px] mx-auto'>
      <h1 className='text-3xl font-bold'>{toggle?'Available Players':`"Selected Player (${purchasePlayer.length}/6)"`}</h1>
      <div>
        <button onClick={()=>setToggle(true)} className={`border-2 border-gray-300 py-3 px-7 font-bold text-[23px] ${toggle=== true && 'bg-[#E7FE29]'} rounded-l-xl border-r-0`}>Available</button>

        <button onClick={()=>setToggle(false)} className={`border-2 border-gray-300 py-3 px-7 font-bold ${toggle === false && 'bg-[#E7FE29]' } text-[23px] rounded-r-xl border-l-0`}>Selected <span>({purchasePlayer.length})</span></button>
      </div>
    </div>

   {
    toggle === true?<Suspense fallback={<div className='flex justify-center'><span className="loading loading-spinner loading-xl   :"></span> <h2 className='ml-3 font-bold'>Loding...</h2></div>}>
    <AvailablePlayers
     
    setPurchasePlayer={setPurchasePlayer}
    purchasePlayer={purchasePlayer}
    setToggleCoine={setToggleCoine}
    toggleCoine={toggleCoine}
    availablePlayers={availablePlayers}>

    </AvailablePlayers>
  </Suspense>: <SelectedPlayers
  handelromve={handelromve}
   purchasePlayer={purchasePlayer}>
    </SelectedPlayers> 
   }

   <Toaster></Toaster>
    </>
  )
}

export default App
