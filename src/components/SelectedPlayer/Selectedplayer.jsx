import React from 'react';

const Selectedplayer = ({player,handelromve}) => {
  // console.log(player)
  const removePlayer =()=>{
     handelromve(player)
  }
  return (
    <div className='border-2 border-gray-300 rounded-xl p-3 flex justify-between items-center mt-5 shadow-md'>
        <div className='flex items-center'>
          <div>
            <img src={player.img} className='w-[70px] h-[70px] rounded-xl' alt="" />
          </div>
          <div className='ml-2'>
            <h1 className='text-2xl font-bold'>{player.name}</h1>
            <p className='text-gray-400'>{player.role}</p>
          </div>
        </div>

        <div onClick={removePlayer}> <img src="https://i.ibb.co.com/4wkDVRhp/Frame.png" alt="" /></div>
      </div>
  );
};

export default Selectedplayer;