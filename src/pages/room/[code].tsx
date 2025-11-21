import { useRouter } from "next/router";
import { useEffect } from "react";
import { RoomProvider } from "@/view/context/RoomContext";
import { useRoom } from "@/view/hooks/useRoom";
import { RoomHeader } from "@/components/RoomHeader";
import { WinnerCard } from "@/components/WinnerCard";
import { HostControls } from "@/components/HostControls";
import { AddMovieForm } from "@/components/AddMovieForm";
import { MovieList } from "@/components/MovieList";

function RoomContent() {
  const router = useRouter();
  const { code } = router.query;
  const { room, loading, error, loadRoom } = useRoom();

  useEffect(() => {
    if (code && typeof code === "string") {
      loadRoom(code);
    }
  }, [code, loadRoom]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-purple-700">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <div className="text-4xl mb-4">🎬</div>
          <p className="text-purple-700 font-semibold">Loading room...</p>
        </div>
      </main>
    );
  }

  if (error || !room) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-purple-700">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <div className="text-4xl mb-4">❌</div>
          <p className="text-red-600 font-semibold">
            {error || "Room not found"}
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-purple-700 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center mb-6">
          <RoomHeader />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 justify-items-center">
          <WinnerCard />
          <HostControls />
          <AddMovieForm />
          <MovieList />
        </div>
      </div>
    </main>
  );
}

export default function RoomPage() {
  return (
    <RoomProvider>
      <RoomContent />
    </RoomProvider>
  );
}
