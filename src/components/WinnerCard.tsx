import { useRoom } from '@/view/hooks/useRoom';

export function WinnerCard() {
  const { room } = useRoom();

  if (!room?.winner) return null;

  return (
    <div className="bg-black border-4 border-gradient-to-r from-orange-400 to-yellow-500 p-6 rounded-xl shadow-2xl text-center max-w-md w-full mb-6 mx-auto">
      <div className="flex items-center justify-center gap-3 mb-4">
        <span className="text-4xl">🏆</span>
        <h2 className="text-2xl font-bold text-yellow-400">WINNER!</h2>
        <span className="text-4xl">🏆</span>
      </div>
      
      <div className="bg-linear-to-r from-orange-400 to-yellow-500 p-4 rounded-lg mb-4">
        <h3 className="text-xl font-bold text-black mb-2">
          {room.winner.title}
          {room.winner.year && ` (${room.winner.year})`}
        </h3>
        <p className="text-black font-semibold">
          Added by {room.winner.addedBy}
        </p>
      </div>
      
      <p className="text-white text-sm">
        🎬 Enjoy your movie night! 🍿
      </p>
    </div>
  );
}
