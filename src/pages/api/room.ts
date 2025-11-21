import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { hostName } = req.body;
    res.status(200).json({
      room: {
        code: 'ABCD1234',
        status: 'open',
        movies: [],
        guests: [], // Lista vazia quando a sala é criada
        host: { name: hostName, token: 'mock-host-token' },
        winner: undefined,
      },
      host: { name: hostName, token: 'mock-host-token' },
    });
  } else {
    res.status(405).end();
  }
}
