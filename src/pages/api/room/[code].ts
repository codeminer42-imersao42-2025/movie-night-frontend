import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const { code } = req.query;
    

    const isFinished = Math.random() > 0.5;
    
    const movies = [
      { title: 'The Matrix', year: 1999, addedBy: 'John' },
      { title: 'Inception', year: 2010, addedBy: 'Alice' },
      { title: 'Oppenheimer', year: 2023, addedBy: 'Bob' },
      { title: 'Night at the Museum', year: 2006, addedBy: 'Carol' },
      { title: 'Papillon', year: 2017, addedBy: 'Dave' },
    ];
    

    const randomWinner = isFinished ? movies[Math.floor(Math.random() * movies.length)] : undefined;
    
    res.status(200).json({
      code,
      status: isFinished ? 'finished' : 'open',
      movies,
      guests: [
        { name: 'John', token: 'guest-john-token' },
        { name: 'Alice', token: 'guest-alice-token' },
        { name: 'Bob', token: 'guest-bob-token' },
        { name: 'Carol', token: 'guest-carol-token' },
        { name: 'Dave', token: 'guest-dave-token' },
      ],
      host: { name: 'Host', token: 'mock-host-token' },
      winner: randomWinner,
    });
  } else {
    res.status(405).end();
  }
}
