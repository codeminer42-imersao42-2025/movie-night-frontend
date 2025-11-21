import { useRoom } from '@/view/hooks/useRoom';
import { Button } from './Button';

export function RoomHeader() {
  const { room, currentUser, isHost, copyRoomCode, leaveRoom } = useRoom();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg text-center max-w-md w-full mb-4">
      <div className="flex justify-between items-start mb-4">
        <div></div>
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-2xl font-bold text-purple-700 bg-purple-100 border border-purple-50 p-1.5 rounded">
            Room {room?.code}
          </h1>
          <span className={`text-sm px-2 py-1 rounded ${
            room?.status === 'open' 
              ? 'bg-green-100 text-green-700' 
              : 'bg-orange-100 text-orange-700'
          }`}>
            {room?.status === 'open' ? '🟢 Open' : '🏁 Finished'}
          </span>
        </div>
        <button
          onClick={leaveRoom}
          className="text-red-500 hover:text-red-700 text-sm font-semibold"
        >
          Leave
        </button>
      </div>
      
      <div className="flex items-center justify-center gap-2 mb-4 bg-purple-50 px-4 py-2 rounded w-fit mx-auto border border-purple-200">
        <span className="text-lg">👑</span>
        <p className="text-purple-600">Host: {room?.host.name}</p>
      </div>

      {currentUser && (
        <div className="flex items-center justify-center gap-2 mb-4 bg-blue-50 px-4 py-2 rounded w-fit mx-auto border border-blue-200">
          <span className="text-lg">{isHost ? '👑' : '👤'}</span>
          <p className="text-blue-600">You: {currentUser.name}</p>
        </div>
      )}

      <Button variant="secondary" onClick={copyRoomCode} className="w-full">
        📋 Copy room code
      </Button>
    </div>
  );
}
