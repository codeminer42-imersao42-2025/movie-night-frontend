import React from "react";
import { Button } from "./Button";

interface HeroProps {
  onCreateRoom: () => void;
  onJoinRoom?: () => void;
}

export function Hero({ onCreateRoom, onJoinRoom }: HeroProps) {
  return (
    <section className="flex flex-col items-center justify-center w-full">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
        <ul className="border border-purple-100 bg-purple-50 p-3 rounded-2xl font-bold mb-8 text-purple-900 text-base space-y-2 ">
          <li>Create a room and share the code</li>
          <li>Friends join and add movies</li>
          <li>Host draws the winner</li>
        </ul>
        <div className="flex flex-col gap-3">
          <Button variant="primary" onClick={onCreateRoom}>
            Create a room
          </Button>
          <Button variant="secondary" onClick={onJoinRoom}>
            Join a room
          </Button>
        </div>
      </div>
    </section>
  );
}
