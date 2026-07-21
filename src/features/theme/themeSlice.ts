import { createSlice } from "@reduxjs/toolkit";

/**
 * UI-level state: the active color theme and whether the mobile
 * navigation drawer is currently open.
 */
interface ThemeSliceState {
  isMenuOpen: boolean;
  theme: "light" | "dark";
}

const initialState: ThemeSliceState = {
  isMenuOpen: false,
  theme: "light",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    /** Flips the mobile navigation drawer between open and closed. */
    toggleMenu: (state) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    /** Forces the mobile navigation drawer closed. */
    closeMenu: (state) => {
      state.isMenuOpen = false;
    },
    /** Switches between the light and dark color themes. */
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
  },
});

export default themeSlice.reducer;
export const { toggleMenu, closeMenu, toggleTheme } = themeSlice.actions;
