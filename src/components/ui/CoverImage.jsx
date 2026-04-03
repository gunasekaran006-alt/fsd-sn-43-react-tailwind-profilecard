import React from 'react';

function CoverImage(props) {
  return (
    <div 
      className='h-32 w-full bg-cover bg-center relative' 
      style={{ backgroundImage: `url(${props.image || 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2000&auto=format&fit=crop'})` }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-20"></div> {/* Dark Overlay */}
    </div>
  );
}

export default CoverImage;