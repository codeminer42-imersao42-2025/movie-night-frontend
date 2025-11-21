import { useRoom } from "@/view/hooks/useRoom";
import { Button } from "./Button";

export function RoomHeader() {
  const { room, currentUser, isHost, copyRoomCode, leaveRoom } = useRoom();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg text-center max-w-md w-full mb-4">
      <div className="relative mb-6">
        <button
          onClick={leaveRoom}
          className="absolute top-0 right-0 text-red-500 hover:text-red-700 text-sm font-semibold transition-colors duration-200 bg-red-50 hover:bg-red-100 px-2 py-1 rounded"
        >
          Leave
        </button>

 
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-2xl font-bold text-purple-700 bg-purple-100 border border-purple-50 p-1.5 rounded">
            Room {room?.code}
          </h1>
          <span
            className={`text-sm px-2 py-1 rounded ${
              room?.status === "open"
                ? "bg-green-100 text-green-700"
                : "bg-orange-100 text-orange-700"
            }`}
          >
            {room?.status === "open" ? "🟢 Open" : "🏁 Finished"}
          </span>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-center gap-2 bg-linear-to-r from-yellow-50 to-amber-50 px-4 py-2 rounded-lg border-2 border-yellow-200">
          <span className="text-lg">👑</span>
          <p className="text-amber-700 font-semibold">
            Host: <span className="text-amber-800">{room?.host.name}</span>
          </p>
        </div>


        {currentUser && (
          <div
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg border-2 ${
              isHost
                ? "bg-linear-to-r from-purple-50 to-indigo-50 border-purple-200 text-purple-700"
                : "bg-linear-to-r from-blue-50 to-cyan-50 border-blue-200 text-blue-700"
            }`}
          >
            <span className="text-lg">{isHost ? "🎯" : "👤"}</span>
            <p className="font-semibold">
              You:{" "}
              <span className={isHost ? "text-purple-800" : "text-blue-800"}>
                {currentUser.name}
              </span>
              {isHost && (
                <span className="text-xs ml-2 bg-purple-200 px-2 py-0.5 rounded-full">
                  HOST
                </span>
              )}
            </p>
          </div>
        )}
      </div>

      <Button variant="secondary" onClick={copyRoomCode} className="w-full">
        📋 Copy room code
      </Button>
    </div>
  );
}
