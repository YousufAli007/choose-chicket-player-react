import React from 'react';
import Selectedplayer from '../SelectedPlayer/Selectedplayer';

const SelectedPlayers = ({purchasePlayer,handelromve}) => {
  // console.log(purchasePlayer)
  return (
    <div className='max-w-[1280px] mx-auto'>
       {
        purchasePlayer.map(player=><Selectedplayer key={player.name} handelromve={handelromve}   player={player}></Selectedplayer>)
       }
    </div>
  );
};

export default SelectedPlayers;