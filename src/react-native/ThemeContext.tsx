/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, ReactNode } from "react";
import { SduiTheme } from "./types";

interface ThemeContextProps {
  theme: SduiTheme;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const SduiNativeThemeProvider: React.FC<{ theme: SduiTheme; children: ReactNode }> = ({
  theme,
  children,
}) => {
  return <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>;
};

export const useSduiNativeTheme = (): SduiTheme => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useSduiNativeTheme must be used within an SduiNativeThemeProvider");
  }
  return context.theme;
};
