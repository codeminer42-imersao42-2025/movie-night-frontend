import { Room } from "@/domain/models/room";
import { User } from "@/domain/models/user";
import { API_BASE_URL } from "./api";

// TODO: Replace with actual API call!!
// const response = await fetch(`${API_BASE_URL}/api/room`, {

export async function createRoom(
  hostName: string
): Promise<{ room: Room; host: User }> {
  const response = await fetch("/api/room", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ hostName }),
  });
  if (!response.ok) throw new Error("Failed to create room");
  return response.json();
}

export async function joinRoom(
  roomCode: string,
  guestName: string
): Promise<{ room: Room; guest: User }> {
  const response = await fetch("/api/room/join", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ roomCode, guestName }),
  });
  if (!response.ok) throw new Error("Failed to join room");
  return response.json();
}

export async function getRoomByCode(code: string): Promise<Room> {
  const response = await fetch(`/api/room/${code}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!response.ok) throw new Error("Failed to get room");
  return response.json();
}

export async function addMovieToRoom(
  roomCode: string,
  title: string,
  year?: number,
  addedBy?: string
): Promise<Room> {
  const response = await fetch("/api/room/movie", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ roomCode, title, year, addedBy }),
  });
  if (!response.ok) throw new Error("Failed to add movie");
  return response.json();
}



export async function finishAndDrawWinner(roomCode: string): Promise<Room> {
  const response = await fetch('/api/room/finish', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ roomCode }),
  });
  if (!response.ok) throw new Error('Failed to finish room');
  return response.json();
}
