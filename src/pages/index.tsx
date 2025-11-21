import { useState } from 'react';
import { Hero } from '../components/Hero';
import { CreateRoomForm } from '../components/CreateRoomForm';
import { JoinRoomForm } from '../components/JoinRoomForm';

type FormType = 'hero' | 'create' | 'join';

export default function Home() {
  const [currentForm, setCurrentForm] = useState<FormType>('hero');

  const goToHero = () => setCurrentForm('hero');

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-purple-700">
      <div className="flex flex-col items-center mb-8">
        <span className="text-6xl mb-2">🎬</span>
        <h1 className="text-5xl font-extrabold text-white tracking-tight">Movie Night</h1>
      </div>
      
      {currentForm === 'hero' && (
        <Hero 
          onCreateRoom={() => setCurrentForm('create')} 
          onJoinRoom={() => setCurrentForm('join')}
        />
      )}
      
      {currentForm === 'create' && (
        <CreateRoomForm onBack={goToHero} />
      )}
      
      {currentForm === 'join' && (
        <JoinRoomForm onBack={goToHero} />
      )}
    </main>
  );
}
