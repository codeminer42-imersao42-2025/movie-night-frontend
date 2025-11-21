import { useState } from 'react';
import { useRouter } from 'next/router';
import { createRoom } from '../services/roomService';

export function CreateRoomForm() {
  const [hostName, setHostName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { room, host } = await createRoom(hostName);
      localStorage.setItem('hostToken', host.token);
      // Redireciona para a tela da sala
      router.push(`/room/${room.code}`);
    } catch (err) {
      setError('Failed to create room');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-8 p-4 bg-white text-purple-950 rounded shadow-lg">
      <label className="block mb-2 font-bold">Host name</label>
      <input
        type="text"
        value={hostName}
        onChange={e => setHostName(e.target.value)}
        required
        className="w-full p-2 border rounded mb-4"
        placeholder="Enter your name"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-purple-600 text-white px-4 py-2 rounded-full w-full"
      >
        {loading ? 'Creating...' : 'Create room'}
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </form>
  );
}
