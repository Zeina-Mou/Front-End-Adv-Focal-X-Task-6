import { GrLinkNext, GrLinkPrevious } from "react-icons/gr";
import PostCard from "./PostCard";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { selectAllPosts } from "../../features/posts/postsSlice";
import {
  selectCurrentPage,
  getPageNumbers,
  goToPage,
  nextPage,
  previousPage,
} from "../../features/pagination/paginationSlice";

/** Number of posts shown per page in the paginated listing. */
const POSTS_PER_PAGE = 6;

/**
 * Paginated grid of every post in the dataset, with Previous/Next
 * buttons and numbered page controls (with ellipses for long lists).
 */
const PostList = () => {
  const { theme } = useSelector((state: RootState) => state.theme);
  const posts = useSelector(selectAllPosts);
  const currentPage = useSelector(selectCurrentPage);

  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const pageNumbers = getPageNumbers(currentPage, totalPages);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const currentPosts = posts.slice(startIndex, endIndex);

  const dispatch = useDispatch();

  return (
    <>
      <section className="py-12">
        <h2 className="text-2xl font-semibold mb-8">All blog posts</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentPosts.map((post) => (
            <PostCard
              key={post.id}
              id={post.id}
              coverImage={post.coverImage}
              title={post.title}
              author={post.author}
              date={post.date}
              shortDescription={post.shortDescription}
              categories={post.categories}
              theme={theme as "light" | "dark"}
            />
          ))}
        </div>
      </section>

      <div className="flex flex-col gap-4 lg:flex-row items-center justify-between py-10">
        <button onClick={() => dispatch(previousPage())} disabled={currentPage === 1}>
          <div className="flex items-center gap-2">
            <GrLinkPrevious />
            Previous
          </div>
        </button>

        <div className="flex items-center gap-2">
          {pageNumbers.map((page, index) =>
            page === "..." ? (
              <span key={index} className="w-10 h-10 flex items-center justify-center">
                ...
              </span>
            ) : (
              <button
                key={index}
                onClick={() => dispatch(goToPage(page as number))}
                className={`w-10 h-10 rounded-lg cursor-pointer ${
                  currentPage === page
                    ? "bg-[#F9F5FF] text-[#7F56D9] font-medium text-sm"
                    : "hover:text-[#7F56D9]"
                }`}
              >
                {page}
              </button>
            )
          )}
        </div>

        <button onClick={() => dispatch(nextPage(totalPages))} disabled={currentPage === totalPages}>
          <div className="flex items-center gap-2">
            Next
            <GrLinkNext />
          </div>
        </button>
      </div>
    </>
  );
};

export default PostList;
