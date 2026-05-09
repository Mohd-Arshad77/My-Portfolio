import { useThemeContext } from '@context/ThemeContext';

/**
 * Convenience hook to access theme state and toggle.
 * Returns { theme, isDark, toggleTheme }
 */
const useTheme = () => {
  return useThemeContext();
};

export default useTheme;
