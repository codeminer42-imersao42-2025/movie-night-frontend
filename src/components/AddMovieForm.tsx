import { useState } from 'react';
import { useRoom } from '@/view/hooks/useRoom';
import { Button } from './Button';

export function AddMovieForm() {
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const { addMovie, loading, error, room } = useRoom();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addMovie(title, year ? parseInt(year) : undefined);
    setTitle('');
    setYear('');
  };

  if (room?.status === 'finished') return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md text-purple-700">
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="text-2xl">➕</span>
        <h2 className="text-xl font-bold text-purple-700">Add Movie</h2>
      </div>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Movie title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full p-3 border rounded-lg mb-3"
        />
        <input
          type="number"
          placeholder="Year (optional)"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Adding...' : '🎬 Add Movie'}
        </Button>
        {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
      </form>
    </div>
  );
}
