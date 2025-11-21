import { useRoom } from '@/view/hooks/useRoom';
import { Button } from './Button';

export function HostControls() {
  const { isHost, room, finishRoom, loading } = useRoom();

  if (!isHost || room?.status === 'finished') return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg text-center w-full max-w-md">
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="text-2xl">🎯</span>
        <h2 className="text-xl font-bold text-purple-700">Host Controls</h2>
      </div>
      <p className="text-gray-600 mb-4">Ready to pick a winner?</p>
      <Button 
        variant="primary" 
        className="w-full" 
        onClick={finishRoom}
        disabled={loading || !room?.movies.length}
      >
        {loading ? 'Drawing...' : '🎲 Finish & Draw Winner'}
      </Button>
      {!room?.movies.length && (
        <p className="text-sm text-gray-500 mt-2">
          Need at least one movie to draw
        </p>
      )}
    </div>
  );
}
