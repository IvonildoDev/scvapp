import React, { createContext, useContext } from 'react';

export const ThemeContext = createContext({
    isDark: false,
    setIsDark: () => { },
});

export function useTheme() {
    return useContext(ThemeContext);
}
