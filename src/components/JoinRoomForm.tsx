import { useState } from 'react';
import { useRouter } from 'next/router';
import { joinRoom } from '../services/roomService';
import { Button } from './Button';

interface JoinRoomFormProps {
  onBack: () => void;
}

export function JoinRoomForm({ onBack }: JoinRoomFormProps) {
  const [roomCode, setRoomCode] = useState('');
  const [guestName, setGuestName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { room, guest } = await joinRoom(roomCode.toUpperCase(), guestName);
      localStorage.setItem('guestToken', guest.token);
      localStorage.setItem('guestName', guest.name);
      router.push(`/room/${room.code}`);
    } catch (err) {
      setError('Failed to join room. Check if the room code is correct.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-8 p-4 bg-white text-purple-950 rounded shadow-lg">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 text-purple-700 hover:underline font-semibold hover:cursor-pointer"
      >
        ← Back
      </button>
      
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🚪</span>
        <h2 className="text-xl font-bold text-purple-700">Join Room</h2>
      </div>

      <label className="block mb-2 font-bold">Room Code</label>
      <input
        type="text"
        value={roomCode}
        onChange={e => setRoomCode(e.target.value)}
        required
        className="w-full p-2 border rounded mb-4 uppercase"
        placeholder="Enter room code"

      />

      <label className="block mb-2 font-bold">Your Name</label>
      <input
        type="text"
        value={guestName}
        onChange={e => setGuestName(e.target.value)}
        required
        className="w-full p-2 border rounded mb-4"
        placeholder="Enter your display name"
      />

      <Button
        type="submit"
        variant="primary"
        disabled={loading}
        className="w-full"
      >
        {loading ? 'Joining...' : '🎬 Join Room'}
      </Button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </form>
  );
}
