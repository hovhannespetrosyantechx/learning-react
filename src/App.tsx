// import { useState } from 'react'
import './App.css'
import ProfileCard from './components/ProfileCard';
import alexImg from './assets/christina-wocintechchat-com-m-0Zx1bDv5BNY-unsplash.jpg';
import samImg from './assets/clay-elliot-HfMCgqOLTyM-unsplash.jpg';
import jordanImg from './assets/raymond-owusu-afriyie-XlRB3fKHCQA-unsplash.jpg';

const teamMembers = [
  { name: "Alex", role: "Developer", image: alexImg },
  { name: "Sam", role: "Designer", image: samImg },
  { name: "Jordan", role: "Manager", image: jordanImg }
];

function App() {
  return (
    <div>
      <h1 className='title'>Our Team</h1>
      <div className='content'>
        <ProfileCard name={teamMembers[0].name} role={teamMembers[0].role} picture={teamMembers[0].image}/>
        <ProfileCard name={teamMembers[1].name} role={teamMembers[1].role} picture={teamMembers[1].image}/>
        <ProfileCard name={teamMembers[2].name} role={teamMembers[2].role} picture={teamMembers[2].image}/>
      </div>
    </div>
  );
}

export default App
