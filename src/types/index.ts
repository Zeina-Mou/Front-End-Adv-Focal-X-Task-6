/**
 * Shared TypeScript contracts used across the blog platform.
 *
 * Keeping every shape in a single module makes it easy to see how data
 * flows from the JSON dataset, through the Redux store, and into the
 * presentational components.
 */

/** A single word inside a paragraph that should be rendered as a hyperlink. */
export interface InlineLink {
  /** The exact word/phrase to match inside the paragraph text. */
  word: string;
  /** Destination URL for the link. */
  url: string;
}

/** Backwards-compatible alias kept for components that only need a link shape. */
export type LinkWord = InlineLink;

/** One paragraph of a post section, with optional inline styling rules. */
export interface ContentBlock {
  /** Raw paragraph text. */
  text: string;
  /** Renders the whole paragraph in bold when true. */
  bold?: boolean;
  /** Centers the paragraph when true. */
  center?: boolean;
  /** Individual words/phrases inside `text` that should be bold. */
  boldWords?: string[];
  /** Individual words/phrases inside `text` that should become links. */
  links?: InlineLink[];
}

/** A titled group of paragraphs inside a post, with an optional illustration. */
export interface PostSection {
  /** Path to the illustration image for this section. */
  image: string;
  /** Index of the block after which the image should be inserted. */
  imageAfterBlock?: number;
  /** Primary section heading. */
  title?: string;
  /** Secondary/sub heading. */
  title2?: string;
  /** Paragraphs that make up the section. */
  blocks: ContentBlock[];
}

/** A category tag with a pre-computed Tailwind class name for its pill color. */
export interface CategoryTag {
  name: string;
  className: string;
}

/** A full blog post record, as stored in the dataset. */
export interface Post {
  id: number;
  title: string;
  author: string;
  day: string;
  date: string;
  coverImage: string;
  shortDescription: string;
  categories: CategoryTag[];
  sections: PostSection[];
}

/** Redux state slice that owns the post collection and current selection. */
export interface PostsState {
  posts: Post[];
  selectedPostId: number | null;
}

/** Props accepted by the `PostCard` component. */
export interface PostCardProps {
  id: number;
  coverImage: string;
  title: string;
  author?: string;
  date: string;
  day?: string;
  shortDescription: string;
  categories: CategoryTag[];
  theme: "light" | "dark";
  horizontal?: boolean;
  size?: "small" | "large";
}

/** Props accepted by the `PostDetail` component. */
export interface PostDetailProps {
  postId: number;
}

/** Props accepted by the `PageHero` component. */
export interface PageHeroProps {
  title: string;
}

/** Props accepted by the `NavLink` component. */
export interface NavLinkProps {
  to: string;
  label: string;
  onClick?: () => void;
}

/** Props accepted by the `NewsletterForm` component. */
export interface NewsletterFormProps {
  badge?: string;
  title?: string;
  description?: string;
  placeholder?: string;
  buttonText?: string;
  privacyText?: string;
  privacyLinkText?: string;
  onSubscribe?: (email: string) => void;
}

/** Props accepted by the `ThemeSwitch` component. */
export interface ThemeSwitchProps {
  isDark: boolean;
  onToggle: () => void;
}

/** Redux state slice that owns pagination for the post listing page. */
export interface PaginationState {
  currentPage: number;
}
