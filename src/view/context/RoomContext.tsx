import React, { createContext, useState, useCallback } from 'react';
import { Room } from '@/domain/models/room';
import { User } from '@/domain/models/user';
import { getRoomByCode, addMovieToRoom, finishAndDrawWinner } from '@/services/roomService';

interface RoomContextType {
  room: Room | null;
  currentUser: User | null;
  isHost: boolean;
  loading: boolean;
  error: string;
  loadRoom: (code: string) => Promise<void>;
  addMovie: (title: string, year?: number) => Promise<void>;
  finishRoom: () => Promise<void>;
  leaveRoom: () => void;
  copyRoomCode: () => void;
}

export const RoomContext = createContext<RoomContextType | null>(null);

export function RoomProvider({ children }: { children: React.ReactNode }) {
  const [room, setRoom] = useState<Room | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isHost = currentUser?.token === room?.host?.token;

  const loadRoom = useCallback(async (code: string) => {
    setLoading(true);
    setError('');
    try {
      const roomData = await getRoomByCode(code);
      setRoom(roomData);
      
      const hostToken = localStorage.getItem('hostToken');
      if (hostToken && roomData.host.token === hostToken) {
        setCurrentUser(roomData.host);
        return;
      }
      
      const guestToken = localStorage.getItem('guestToken');
      const guestName = localStorage.getItem('guestName');
      if (guestToken && guestName) {
        const guest = roomData.guests?.find(g => g.token === guestToken);
        if (guest) {
          setCurrentUser(guest);
        } else {
          setCurrentUser({ name: guestName, token: guestToken });
        }
      }
      
    } catch (err) {
      setError('Failed to load room');
    } finally {
      setLoading(false);
    }
  }, []);

  const addMovie = useCallback(async (title: string, year?: number) => {
    if (!currentUser || !room) return;
    
    setLoading(true);
    setError('');
    try {
      const updatedRoom = await addMovieToRoom(room.code, title, year, currentUser.name);
      setRoom(updatedRoom);
    } catch (err) {
      setError('Failed to add movie');
    } finally {
      setLoading(false);
    }
  }, [currentUser, room]);

  const finishRoom = useCallback(async () => {
    if (!room || !isHost) return;
    
    setLoading(true);
    setError('');
    try {
      const updatedRoom = await finishAndDrawWinner(room.code);
      setRoom(updatedRoom);
    } catch (err) {
      setError('Failed to finish room');
    } finally {
      setLoading(false);
    }
  }, [room, isHost]);

  const leaveRoom = useCallback(() => {
    localStorage.removeItem('hostToken');
    localStorage.removeItem('guestToken');
    localStorage.removeItem('guestName');
    setRoom(null);
    setCurrentUser(null);
    window.location.href = '/';
  }, []);

  const copyRoomCode = useCallback(() => {
    if (room) {
      navigator.clipboard.writeText(room.code);
    }
  }, [room]);

  return (
    <RoomContext.Provider value={{
      room,
      currentUser,
      isHost,
      loading,
      error,
      loadRoom,
      addMovie,
      finishRoom,
      leaveRoom,
      copyRoomCode
    }}>
      {children}
    </RoomContext.Provider>
  );
}
