import { create } from 'zustand';
import { DEMO_MODE } from '../api';

// The prototype starts signed in as a guest so every page can be explored

interface AuthStore {
  isLoggedIn: boolean;
  userName: string;
  login: (name: string, token: string) => void;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isLoggedIn: !!localStorage.getItem('token') || DEMO_MODE,
  userName: localStorage.getItem('userName') || (DEMO_MODE ? 'Guest' : ''),
  login: (name: string, token: string) => {
    localStorage.setItem('token', token);
    localStorage.setItem('userName', name);
    set({ isLoggedIn: true, userName: name });
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    set({ isLoggedIn: false, userName: '' });
  },
  checkAuth: () => {
    const token = localStorage.getItem('token');
    if (token) {
      set({ isLoggedIn: true, userName: localStorage.getItem('userName') || '' });
    }
  }
}));
