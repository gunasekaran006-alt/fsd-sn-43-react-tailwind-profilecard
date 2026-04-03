import React from 'react';

function SkillChip(props) {
  return (
    <span className='px-3 py-1 bg-white border border-gray-200 text-gray-700 text-xs rounded-full shadow-sm font-semibold hover:bg-purple-50 hover:border-purple-300 hover:text-purple-700 transition-all cursor-default'>
      {props.skill}
    </span>
  );
}

export default SkillChip;