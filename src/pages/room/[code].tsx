import { useRouter } from 'next/router';

export default function RoomPage() {
  const router = useRouter();
  const { code } = router.query;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="bg-white p-6 rounded shadow text-center">
        <h1 className="text-2xl font-bold mb-4">Room Created!</h1>
        <p className="mb-2">Share this code with your friends:</p>
        <div className="text-3xl font-mono bg-gray-100 p-4 rounded mb-4">{code}</div>
        <p className="text-gray-600">Wait for your friends to join. When ready, add movies and draw the winner!</p>
      </div>
    </main>
  );
}
