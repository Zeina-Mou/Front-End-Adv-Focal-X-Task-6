import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import type { PaginationState } from "../../types";

const initialState: PaginationState = {
  currentPage: 1,
};

const paginationSlice = createSlice({
  name: "pagination",
  initialState,
  reducers: {
    /** Advances to the next page, up to `totalPages` passed as the payload. */
    nextPage(state, action: PayloadAction<number>) {
      const totalPages = action.payload;

      if (state.currentPage < totalPages) {
        state.currentPage++;
      }
    },

    /** Goes back one page, stopping at page 1. */
    previousPage(state) {
      if (state.currentPage > 1) {
        state.currentPage--;
      }
    },

    /** Jumps directly to a specific page number. */
    goToPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },

    /** Resets pagination back to the first page. */
    resetPage(state) {
      state.currentPage = 1;
    },
  },
});

export const { nextPage, previousPage, goToPage, resetPage } =
  paginationSlice.actions;

export default paginationSlice.reducer;

/** Returns the currently active page number. */
export const selectCurrentPage = (state: RootState) =>
  state.pagination.currentPage;

/**
 * Builds the list of page numbers/ellipses to render in the pagination
 * control, keeping at most 6 visible items at once.
 *
 * The visible page numbers are collected into a `Set` (first page, last
 * page, current page, and its immediate neighbors), then sorted and
 * scanned once to insert an ellipsis wherever a gap remains between
 * consecutive visible numbers. This always centers the window on the
 * actual current page — a fixed page like `[1, 2, 3, 4, "...", total]`
 * would otherwise be returned for every one of the first few pages
 * regardless of which one is actually current.
 */
export const getPageNumbers = (
  currentPage: number,
  totalPages: number
): (number | string)[] => {
  const maxVisible = 6;

  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const visiblePages = new Set<number>([
    1,
    totalPages,
    currentPage,
    Math.max(1, currentPage - 1),
    Math.min(totalPages, currentPage + 1),
  ]);

  const sortedPages = Array.from(visiblePages).sort((a, b) => a - b);
  const result: (number | string)[] = [];

  sortedPages.forEach((page, index) => {
    const previousPage = sortedPages[index - 1];
    if (index > 0 && page - previousPage > 1) {
      result.push("...");
    }
    result.push(page);
  });

  return result;
};
