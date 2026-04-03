import React from 'react';

function Information(props) {
  return (
    <div className='bg-gray-50 p-3 rounded-lg border border-gray-100 transition-colors hover:bg-gray-100 flex flex-col justify-center'>
      <p className='text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1'>{props.label}</p>
      <p className='text-sm font-medium text-gray-800 break-words'>{props.value}</p>
    </div>
  );
}

export default Information;