import { useRoom } from "@/view/hooks/useRoom";

export function MovieList() {
  const { room } = useRoom();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
      <div className="flex items-center justify-center gap-2 mb-4">
        <h2 className="text-xl font-bold text-purple-700">
          Movies ({room?.movies.length || 0})
        </h2>
      </div>

      {room?.movies.length === 0 ? (
        <p className="text-gray-500 text-center">No movies added yet</p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {room?.movies.map((movie, index) => (
            <div key={index} className="bg-purple-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="text-lg">🎥</span>
                <div>
                  <p className="font-semibold text-purple-700">
                    {movie.title} {movie.year && `(${movie.year})`}
                  </p>
                  <p className="text-sm text-gray-600">
                    Added by {movie.addedBy}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
