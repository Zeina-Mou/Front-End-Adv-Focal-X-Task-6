import { createSlice, createSelector, type PayloadAction } from "@reduxjs/toolkit";
import posts from "../../data/posts.json";
import type { RootState } from "../../app/store";
import type { Post, PostsState } from "../../types";

const initialState: PostsState = {
  posts: posts as Post[],
  selectedPostId: null,
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    /** Marks a post as the one currently being viewed on the detail page. */
    selectPost(state, action: PayloadAction<number>) {
      state.selectedPostId = action.payload;
    },
    /** Clears the currently selected post. */
    clearSelectedPost(state) {
      state.selectedPostId = null;
    },
  },
});

export const { selectPost, clearSelectedPost } = postsSlice.actions;
export default postsSlice.reducer;

/** Returns every post in the dataset, in their original order. */
export const selectAllPosts = (state: RootState) => state.posts.posts;

/** Returns the currently selected post id, if any. */
const selectSelectedPostId = (state: RootState) => state.posts.selectedPostId;

/**
 * Returns the four most recently added posts, used on the home page.
 * Memoized with `createSelector` so components subscribed to it only
 * re-render when `posts` itself actually changes, instead of getting a
 * brand-new array (and re-rendering) on every unrelated state update.
 */
export const selectRecentPosts = createSelector([selectAllPosts], (posts) =>
  posts.slice(-4)
);

/** Looks up a single post by its numeric id. */
export const selectPostById = (state: RootState, postId: number) =>
  state.posts.posts.find((post) => post.id === postId);

/** Returns the post currently selected for the detail page, if any. */
export const selectCurrentPost = createSelector(
  [selectAllPosts, selectSelectedPostId],
  (posts, selectedPostId) => {
    if (selectedPostId === null) return null;
    return posts.find((post) => post.id === selectedPostId) ?? null;
  }
);

/**
 * Returns posts that share at least one category with the currently
 * selected post, excluding the selected post itself.
 */
export const selectRelatedPosts = createSelector(
  [selectAllPosts, selectCurrentPost],
  (posts, currentPost) => {
    if (!currentPost) return [];

    const currentCategoryNames = currentPost.categories.map(
      (category) => category.name
    );

    return posts.filter(
      (post) =>
        post.id !== currentPost.id &&
        post.categories.some((category) =>
          currentCategoryNames.includes(category.name)
        )
    );
  }
);

/**
 * Returns posts belonging to a given category (defaults to the selected
 * post's primary category), excluding the selected post itself.
 */
export const selectPostsByCategory = createSelector(
  [selectAllPosts, selectCurrentPost, (_state: RootState, category?: string) => category],
  (posts, currentPost, category) => {
    if (!currentPost) return [];

    const targetCategory = category ?? currentPost.categories[0]?.name;

    if (!targetCategory) return [];

    return posts.filter(
      (post) =>
        post.id !== currentPost.id &&
        post.categories.some(
          (category) =>
            category.name.toLowerCase() === targetCategory.toLowerCase()
        )
    );
  }
);

/** Returns the sorted list of unique category names across all posts. */
export const selectAllCategories = createSelector([selectAllPosts], (posts) => {
  const categories = new Set<string>();

  posts.forEach((post) => {
    post.categories.forEach((category) => categories.add(category.name));
  });

  return Array.from(categories).sort();
});
