import { useState } from 'react';
import { Hero } from '../components/Hero';
import { CreateRoomForm } from '../components/CreateRoomForm';

export default function Home() {
  const [showCreateRoom, setShowCreateRoom] = useState(false);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-purple-700">
      <div className="flex flex-col items-center mb-8">
        <span className="text-6xl mb-2">🎬</span>
        <h1 className="text-5xl font-extrabold text-white tracking-tight">Movie Night</h1>
      </div>
      {showCreateRoom ? (
        <CreateRoomForm onBack={() => setShowCreateRoom(false)} />
      ) : (
        <Hero onCreateRoom={() => setShowCreateRoom(true)} />
      )}
    </main>
  );
}
