import React, { createContext, useContext, useReducer, ReactNode, useState } from 'react';
import { ThemeProvider } from './ThemeProvider';
import { AuthProvider } from './auth/AuthProvider';


// Global application state types
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface AppState {
  user: User | null;
  isLoading: boolean;
  notifications: any[];
  language: 'en' | 'ha' | 'yo' | 'ig';
}

// App Mode type (for website / auth / dashboard)
type AppMode = 'website' | 'auth' | 'app';

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'ADD_NOTIFICATION'; payload: any }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'SET_LANGUAGE'; payload: 'en' | 'ha' | 'yo' | 'ig' };

const initialState: AppState = {
  user: null,
  isLoading: false,
  notifications: [],
  language: 'en',
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  appMode: AppMode;
  setAppMode: React.Dispatch<React.SetStateAction<AppMode>>;
} | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [...state.notifications, action.payload] };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload),
      };
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    default:
      return state;
  }
}

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  // ✅ Add this global state
  const [appMode, setAppMode] = useState<AppMode>('website');

  return (
    <ThemeProvider defaultTheme="light" storageKey="medcare-nigeria-theme">
      <AuthProvider>
        <AppContext.Provider value={{ state, dispatch, appMode, setAppMode }}>
          {children}
        </AppContext.Provider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

// Helper hooks
export function useUser() {
  const { state, dispatch } = useApp();

  const setUser = (user: User | null) => {
    dispatch({ type: 'SET_USER', payload: user });
  };

  return { user: state.user, setUser };
}

export function useNotifications() {
  const { state, dispatch } = useApp();

  const addNotification = (notification: any) => {
    dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
  };

  const removeNotification = (id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  };

  return {
    notifications: state.notifications,
    addNotification,
    removeNotification,
  };
}

export function useLanguage() {
  const { state, dispatch } = useApp();

  const setLanguage = (language: 'en' | 'ha' | 'yo' | 'ig') => {
    dispatch({ type: 'SET_LANGUAGE', payload: language });
  };

  return { language: state.language, setLanguage };
}
