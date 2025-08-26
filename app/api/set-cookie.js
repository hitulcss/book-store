import { serialize } from 'cookie';

export default function handler(req, res) {
  const cookie = serialize('myCookie', 'cookieValue', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 365 * 2,
  });

  res.setHeader('Set-Cookie', cookie);
  res.status(200).json({ message: 'Cookie set' });
}