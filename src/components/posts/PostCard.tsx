import { Link } from "react-router-dom";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import type { PostCardProps } from "../../types";

/**
 * A clickable preview card for a single post.
 *
 * Supports two layouts:
 * - vertical (default): image on top, content below — used in grids.
 * - horizontal: image beside the content — used for featured/related posts,
 *   with a `size` of "small" or "large" controlling image/text proportions.
 */
const PostCard = ({
  id,
  coverImage,
  title,
  author,
  date,
  day,
  shortDescription,
  categories,
  theme,
  horizontal = false,
  size = "small",
}: PostCardProps) => {
  const isDark = theme === "dark";
  const isLarge = size === "large";

  return (
    <Link
      to={`/blog/${id}`}
      className={`group flex gap-4 ${horizontal ? "flex-col sm:flex-row md:gap-6" : "flex-col h-full"}`}
    >
      {/* Cover image */}
      <div
        className={` overflow-hidden ${
          horizontal ? (isLarge ? "md:w-1/2 shrink-0" : "sm:w-64 shrink-0") : ""
        }`}
      >
        <img
          src={coverImage}
          alt={title}
          className={`w-full object-cover transition duration-300 hover:scale-103 ${
            horizontal ? (isLarge ? "h-64 md:h-80" : "h-48 sm:h-full") : "h-60"
          }`}
        />
      </div>

      {/* Text content */}
      <div className={`flex flex-col ${horizontal ? (isLarge ? "gap-4" : "gap-3") : "gap-4"} flex-1`}>
        {/* Author/day and date */}
        {day ? (
          <p className="text-sm font-semibold text-[#6941C6]">
            {day} , {date}
          </p>
        ) : (
          <p className="text-sm font-semibold text-[#6941C6]">
            {author} • {date}
          </p>
        )}

        {/* Title */}
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-semibold flex-1 ${horizontal && !isLarge ? "text-xl" : "text-2xl"}`}>
            {title}
          </h3>
          <HiOutlineArrowUpRight size={horizontal && !isLarge ? 20 : 24} className="shrink-0 mt-1" />
        </div>

        {/* Short description */}
        <p
          className={`${
            horizontal && !isLarge ? "leading-6 text-sm line-clamp-3" : "leading-7"
          } ${isDark ? "text-[#C0C5D0]" : "text-[#667085]"}`}
        >
          {shortDescription}
        </p>

        {/* Category tags */}
        <div className={`flex flex-wrap gap-2 ${horizontal ? "mt-auto" : ""}`}>
          {categories.map((category, index) => (
            <span
              key={index}
              className={`rounded-full px-3 py-1 text-sm font-medium ${category.className}`}
            >
              {category.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default PostCard;
