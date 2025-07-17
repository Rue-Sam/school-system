import { jwtDecode } from 'jwt-decode';

export function getUserRoleFromToken(): string | null {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const decoded: any = jwtDecode(token);
    return decoded["role"];
  } catch (err) {
    console.error('Invalid token', err);
    return null;
  }
}
