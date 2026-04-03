import React from 'react';
import CoverImage from '../ui/CoverImage';
import Avatar from '../ui/Avatar';
import Role from '../ui/Role';
import Information from '../ui/Information';
import SkillChip from '../ui/SkillChip';
import SocialLink from '../ui/SocialLink';
import Button from '../ui/Button';

function ProfileCard({ user }) {
  const primaryAction = () => alert(`Following ${user.name}...`);
  const secondaryAction = () => alert(`Messaging ${user.name}...`);

  const skillsArray = user.skills ? user.skills.split(',') : [];

  return (
    <div className='bg-white shadow-lg hover:shadow-2xl rounded-2xl w-full max-w-sm overflow-hidden transform hover:-translate-y-2 transition-all duration-300 border border-gray-100 flex flex-col'>
      
      {/* 1. Cover Image */}
      <CoverImage image={user.coverImage} />

      <div className='px-6 pb-6 flex-1 flex flex-col'>
        
        {/* 2. Header (Avatar, Name, Role) */}
        <div className='flex flex-col items-center text-center'>
          <Avatar image={user.image} online={user.isOnline} />
          <h2 className='text-2xl font-extrabold mt-2 text-gray-800'>{user.name}</h2>
          <Role role={user.role} />
        </div>

        {/* 3. Detailed Information & Bio */}
        <div className='mt-6 space-y-3'>
          
          <div className='grid grid-cols-2 gap-3'>
            <Information label="Email" value={user.email} />
            <Information label="Location" value={user.location} />
          </div>

          {/* React Conditional Rendering (Ternary Operator) */}
          {
            user.bio ? (
              <Information label="Bio" value={user.bio} />
            ) : (
              <div className='bg-gray-50 p-3 rounded-lg border border-gray-100 flex justify-center items-center h-full'>
                <p className='text-gray-400 text-sm italic'>No bio available</p>
              </div>
            )
          }

        </div>
        
        {/* 4. Skills Section */}
        <div className='mt-4 bg-gray-50 p-4 rounded-xl border border-gray-100'>
          <p className='text-xs text-gray-400 uppercase tracking-wider font-bold mb-3'>Tech Stack</p>
          <div className='flex flex-wrap gap-2'>
            {skillsArray.map((skill, index) => (
              <SkillChip key={index} skill={skill.trim()} />
            ))}
          </div>
        </div>

        {/* 5. Social Links */}
        <div className='flex justify-center gap-3 mt-5'>
          {user.github && <SocialLink platform="GitHub" url={user.github} />}
          {user.linkedin && <SocialLink platform="LinkedIn" url={user.linkedin} />}
          {user.portfolio && <SocialLink platform="Portfolio" url={user.portfolio} />}
        </div>

        {/* 6. Action Buttons */}
        <div className='mt-auto pt-6 flex gap-3'>
          <Button action={primaryAction} label="Follow" type="primary" />
          <Button action={secondaryAction} label="Message" type="secondary" />
        </div>
        
      </div>
    </div>
  );
}

export default ProfileCard;