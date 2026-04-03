import React from 'react';
import ProfileCard from './components/profile/ProfileCard';

function App() {
  // Data Array 
  const users = [
    {
      id: 1,
      name: "Gunasekaran",
      role: "AI Enhanced Full Stack Developer",
      email: "gunasekaran006@gmail.com",
      location: "Coimbatore , Tamil Nadu, India",
      skills: "React, Node.js, MongoDB, Tailwind, Express",
      bio: "I have over 12 years of experience in Business and Operations , Recently, I completed MERN stack training at Entri to transition into the IT field.",
      image: "https://i.pinimg.com/736x/9b/70/c3/9b70c3a0f2f13299bf727e93d1ac98f7.jpg",
    //   coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop",
      isOnline: true,
      github: "https://github.com/",
      linkedin: "https://linkedin.com/",
      portfolio: "https://portfolio.com"
    },
    {
      id: 2,
      name: "David",
      role: "Data Analyst",
      email: "david123@dataanalyst.in",
      location: "Chennai , Tamil Nadu, India",
      skills: "SQL, Python, R, Tableau/Power BI)",
      bio: "concisely highlight technical expertise (SQL, Python/R, Tableau/Power BI), data cleaning abilities, and business acumen to drive decisions. It should emphasize key achievements in data interpretation, storytelling, and actionable insights to show value. .",
      image: "https://i.pinimg.com/1200x/88/7a/dd/887add485f8879ecb127f270053195f2.jpg",
    //   coverImage: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=2000&auto=format&fit=crop",
      isOnline: false,
      github: "https://github.com/",
      linkedin: "https://linkedin.com/"
    }
  ];

  return (
    <div className='min-h-screen bg-gray-200 py-12 px-4 font-sans'>
      <div className='max-w-6xl mx-auto'>
        
        <h1 className='text-3xl font-extrabold text-center text-gray-800 mb-10'>
          Developer Directory
        </h1>

        {/* Responsive Grid Layout */}
        <div className='flex flex-wrap justify-center gap-8'>
          {users.map((user) => (
            <ProfileCard key={user.id} user={user} />
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;