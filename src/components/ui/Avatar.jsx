import React from 'react';

function Avatar(props) {
  return (
    <div className='relative z-10 -mt-16'>
      <img 
        src={props.image} 
        alt="User Avatar" 
        className='w-28 h-28 rounded-full object-cover border-4 border-white shadow-md bg-white' 
      />
      {
        props.online && (
          <span className='absolute w-5 h-5 bottom-2 right-2 bg-green-500 rounded-full border-2 border-white'></span>
        )
      }
    </div>
  );
}

export default Avatar;