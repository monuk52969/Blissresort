import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
      applyTheme(savedTheme === 'dark');
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefersDark);
      applyTheme(prefersDark);
    }
  }, []);

  const applyTheme = (dark) => {
    const root = document.documentElement;
    if (dark) {
      // Night Mode - Premium Dark Colors
      root.style.setProperty('--bg-color', '#1F1C19');
      root.style.setProperty('--surface-color', '#2a2622');
      root.style.setProperty('--surface-color-light', '#332d27');
      root.style.setProperty('--text-primary', '#FDF5E8');
      root.style.setProperty('--text-secondary', '#b8a895');
      root.style.setProperty('--border-color', 'rgba(253, 245, 232, 0.15)');
    } else {
      // Light Mode - Premium Light Colors
      root.style.setProperty('--bg-color', '#FBF3E4');
      root.style.setProperty('--surface-color', '#f5ead6');
      root.style.setProperty('--surface-color-light', '#fdf5ea');
      root.style.setProperty('--text-primary', '#1F1C19');
      root.style.setProperty('--text-secondary', '#4a443d');
      root.style.setProperty('--border-color', 'rgba(31, 28, 25, 0.1)');
    }
  };

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    applyTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
