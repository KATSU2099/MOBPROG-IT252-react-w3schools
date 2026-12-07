import { createContext, useContext, useEffect, useReducer } from 'react';

export const ThemeContext = createContext(null);

const initialState = { darkMode: false };

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { ...state, darkMode: !state.darkMode };
    case 'SET_THEME':
      return { ...state, darkMode: Boolean(action.payload) };
    default:
      return state;
  }
};

const loadInitialState = (fallback) => {
  try {
    const saved = localStorage.getItem('theme');
    return saved ? { darkMode: saved === 'dark' } : fallback;
  } catch {
    return fallback;
  }
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, initialState, loadInitialState);

  useEffect(() => {
    const theme = state.darkMode ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage unavailable, ignore */
    }
  }, [state.darkMode]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
};
