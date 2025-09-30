import React from 'react';
import Logo from '../../assets/logo.png';
import Coine from '../../assets/Currency.png'

const Naveber = ({toggleCoine}) => {
  return (
         <div className="navbar max-w-[1280px] mx-auto">
  <div className="flex-1">
    <a className="text-xl"> 
      <img  className="w-[60px] h-[60px]" src={Logo} alt="" />
    </a>
  </div>
  <div className="flex items-center">
     <span className='text-[20px] font-bold'>{toggleCoine}</span>
     <span className='mx-1 text-[20px] font-bold p-'>Coin</span>
     <img  src={Coine} alt="" />
  </div>
</div>
  );
};

export default Naveber;