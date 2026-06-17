/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, ReactNode } from "react";
import { SduiTheme } from "../types";

const defaultTheme: SduiTheme = {
  primary: "#F59E0B",
  background: "#FEFCE8",
  text: "#1E3A8A",
  accent: "#3B82F6",
  pillBg: "#FEF08A",
};

const ThemeContext = createContext<SduiTheme>(defaultTheme);

export function ThemeProvider({
  theme,
  children,
}: {
  theme?: Partial<SduiTheme>;
  children: ReactNode;
}) {
  const mergedTheme: SduiTheme = {
    ...defaultTheme,
    ...theme,
  };

  return (
    <ThemeContext.Provider value={mergedTheme}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useSduiTheme() {
  return useContext(ThemeContext);
}
