import React from 'react';

function Button(props) {
  const baseStyle = "flex-1 px-4 py-2 rounded-xl text-sm font-semibold text-white cursor-pointer transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg";
  
  const typeStyle = props.type === "primary" 
    ? "bg-gradient-to-r from-purple-600 to-indigo-600" 
    : props.type === "secondary" 
    ? "bg-gray-800" 
    : "bg-red-500";

  return (
    <button onClick={props.action} className={`${baseStyle} ${typeStyle}`}>
      {props.label}
    </button>
  );
}

export default Button;