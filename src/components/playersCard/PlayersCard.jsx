import React, { useState } from 'react';
import User from '../../assets/Group.png'
import flag from '../../assets/report1.png'
import toast from 'react-hot-toast';
 

const PlayersCard = ({player,setToggleCoine,toggleCoine,setPurchasePlayer,purchasePlayer}) => {
  const playerPrice=player.price
  const handelPlayerCard=(playerData)=>{
    if(toggleCoine <playerPrice){
       toast('You have no abailable cone!')
      return
    }

    setPlayerCard(true);
    setToggleCoine(toggleCoine -playerPrice)
    
    if(purchasePlayer.length < 6){
      setPurchasePlayer([...purchasePlayer,playerData])
    }
    else{
       toast('you con chose only 6 players!')
       return
    }
    toast('purchase player')
  }

  const [playerCard , setPlayerCard] =useState(false)

  return (
    <div key={player.id} className="card bg-[#C5CAE9]  shadow-sm p-4">
  <figure>
    <img className='rounded-xl w-full object-cover h-[500px]'
      src={player.img}
      alt="Shoes" />
  </figure>

  <div className="">
    <div className='flex items-center mt-4'>
      <img src={User} alt="" />
      <h2 className=" text-2xl ml-2 font-extrabold">{player.name}</h2>
    </div>
   
   <div className=' mt-4 flex justify-between items-center border-b-3 border-gray-200'>
    <div className='flex items-center gap-2 '>
      <img src={flag} alt="" />
      <span className='text-gray-400'>{player.nationality}</span>
    </div>
    <span className='btn font-extrabold mb-2'>{player.role}</span>
   </div>
   <div className='font-extrabold  flex justify-between mt-4 text-[20px]'>
    <span className=''> {player.rating}</span>
    <span>5</span>
   </div>
   <div className='flex items-center justify-between mt-4 text-[20px] '>
    <span className='font-bold'>{player.battingStyle}</span>
    <span className='text-gray-500'>{player.bowlingStyle}</span>
   </div>

    <div className="card-actions mt-4 flex justify-between items-center font-bold text-[20px]">
      <p>Price: ${player.price}</p>
      <button disabled={playerCard}
        onClick={()=>handelPlayerCard(player)} className="btn text-[18px] font-semibold">{playerCard?"selected":"Choose Player"}</button>
    </div>
  </div>
</div>
  );
};

export default PlayersCard;