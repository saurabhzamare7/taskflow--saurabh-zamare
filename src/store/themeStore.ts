import { create } from 'zustand';

interface ThemeState {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  initializeTheme: () => void;
}

const THEME_KEY = 'taskflow_theme';

export const useThemeStore = create<ThemeState>((set) => ({
  isDarkMode: false,

  toggleDarkMode: () => {
    set((state) => {
      const newMode = !state.isDarkMode;
      localStorage.setItem(THEME_KEY, JSON.stringify(newMode));
      return { isDarkMode: newMode };
    });
  },

  initializeTheme: () => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme !== null) {
      set({ isDarkMode: JSON.parse(savedTheme) });
    } else {
      // Default to light mode
      set({ isDarkMode: false });
    }
  },
}));
