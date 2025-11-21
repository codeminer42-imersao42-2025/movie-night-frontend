import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { roomCode, guestName } = req.body;

    if (roomCode !== "ABCD1234") {
      return res.status(404).json({ error: "Room not found" });
    }

    const guestToken = `guest-${guestName.toLowerCase()}-token`;

    res.status(200).json({
      room: {
        code: roomCode,
        status: "open",
        movies: [
          { title: "The Matrix", year: 1999, addedBy: "John" },
          { title: "Inception", year: 2010, addedBy: "Alice" },
          { title: "Oppenheimer", year: 2023, addedBy: "Bob" },
          { title: "Night at the Museum", year: 2006, addedBy: "Carol" },
          { title: "Papillon", year: 2017, addedBy: "Dave" },
        ],
        guests: [
          { name: "John", token: "guest-john-token" },
          { name: "Alice", token: "guest-alice-token" },
          { name: "Bob", token: "guest-bob-token" },
          { name: "Carol", token: "guest-carol-token" },
          { name: "Dave", token: "guest-dave-token" },
          { name: guestName, token: guestToken },
        ],
        host: { name: "Host", token: "mock-host-token" },
        winner: undefined,
      },
      guest: { name: guestName, token: guestToken },
    });
  } else {
    res.status(405).end();
  }
}
