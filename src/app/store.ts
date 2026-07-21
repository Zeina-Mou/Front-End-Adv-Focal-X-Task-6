import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../features/theme/themeSlice";
import postsReducer from "../features/posts/postsSlice";
import paginationReducer from "../features/pagination/paginationSlice";

/**
 * Central Redux store for the application.
 *
 * Three independent slices are combined here:
 * - `theme`: color theme + mobile navigation state.
 * - `posts`: the post dataset and the currently selected post.
 * - `pagination`: the current page of the "all posts" listing.
 */
export const store = configureStore({
  reducer: {
    theme: themeReducer,
    posts: postsReducer,
    pagination: paginationReducer,
  },
});

/** Type of the root state, inferred directly from the store. */
export type RootState = ReturnType<typeof store.getState>;

/** Type of the store's `dispatch` function. */
export type AppDispatch = typeof store.dispatch;
