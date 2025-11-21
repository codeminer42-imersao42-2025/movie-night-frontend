import { Room } from '@/models/room';
import { User } from '@/models/user';
import { API_BASE_URL } from './api';

export async function createRoom(hostName: string): Promise<{ room: Room; host: User }> {
  const response = await fetch(`${API_BASE_URL}/api/room`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ hostName }),
  });
  if (!response.ok) throw new Error('Failed to create room');
  return response.json();
}
