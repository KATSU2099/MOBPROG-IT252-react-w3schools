import { createContext, useContext, useEffect, useReducer } from 'react'

const STORAGE_KEY = 'profile-theme'

export const ThemeContext = createContext(null)

const getInitialState = () => {
  let saved = null
  try {
    saved = window.localStorage.getItem(STORAGE_KEY)
  } catch (error) {
    saved = null
  }
  if (saved === 'dark' || saved === 'light') {
    return { theme: saved }
  }
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  return { theme: prefersDark ? 'dark' : 'light' }
}

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE':
      return { theme: state.theme === 'dark' ? 'light' : 'dark' }
    case 'SET_DARK':
      return { theme: 'dark' }
    case 'SET_LIGHT':
      return { theme: 'light' }
    default:
      return state
  }
}

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, null, getInitialState)

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme
    try {
      window.localStorage.setItem(STORAGE_KEY, state.theme)
    } catch (error) {
      // storage can be blocked; the theme still works for this visit
    }
  }, [state.theme])

  const value = {
    state,
    dispatch,
    theme: state.theme,
    isDark: state.theme === 'dark',
    toggleTheme: () => dispatch({ type: 'TOGGLE' }),
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === null) {
    throw new Error('useTheme must be used inside a ThemeProvider')
  }
  return context
}
