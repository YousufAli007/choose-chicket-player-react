import React, { use } from 'react';
import PlayersCard from '../playersCard/PlayersCard';

const AvailablePlayers = ({availablePlayers,setToggleCoine,toggleCoine,setPurchasePlayer,purchasePlayer}) => {
   const players =use(availablePlayers)
  //  console.log(players)
  return (
    <div className='max-w-[1280px] mx-auto grid grid-cols-1 mt-10 gap-5 md:grid-cols-2 lg:grid-cols-3'>
      {
        players.map(player => <PlayersCard
          purchasePlayer={purchasePlayer}
          setPurchasePlayer={setPurchasePlayer}
           key={player.id}
          toggleCoine={toggleCoine}
          setToggleCoine={setToggleCoine}
           player={player}></PlayersCard> )
      }
   
    </div>
  );
};

export default AvailablePlayers;