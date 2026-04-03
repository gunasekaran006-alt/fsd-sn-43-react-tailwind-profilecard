import React from 'react';

function SocialLink(props) {
  return (
    <a 
      href={props.url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className='px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-800 hover:text-white transition-colors shadow-sm'
    >
      {props.platform}
    </a>
  );
}

export default SocialLink;