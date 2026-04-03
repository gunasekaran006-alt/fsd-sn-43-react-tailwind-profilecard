import React from 'react';

function Role(props) {
  return (
    <div className='text-purple-700 text-center text-xs font-bold px-4 py-1 bg-purple-100 rounded-full mt-2 shadow-sm inline-block'>
      {props.role}
    </div>
  );
}

export default Role;