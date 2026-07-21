import { useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../app/store";
import {
  selectPost,
  selectRelatedPosts,
  selectCurrentPost,
} from "../features/posts/postsSlice";
import PostDetail from "../components/posts/PostDetail";
import PostCard from "../components/posts/PostCard";
import NewsletterForm from "../components/common/NewsletterForm";

/**
 * Single post page: reads the `:id` route param, selects the matching
 * post in the store, and renders the article alongside related posts
 * and a newsletter call-to-action.
 */
const PostDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const { theme } = useSelector((state: RootState) => state.theme);

  const currentPost = useSelector(selectCurrentPost);
  const relatedPosts = useSelector(selectRelatedPosts);

  const isDark = theme === "dark";
  const bgColor = isDark ? "bg-[#090D1F]" : "bg-white";
  const textColor = isDark ? "text-white" : "text-[#1A1A1A]";

  const handleSubscribe = useCallback((email: string) => {
    alert(`Thank you for subscribing with ${email}!`);
  }, []);

  useEffect(() => {
    if (id) {
      dispatch(selectPost(Number(id)));
    }
  }, [id, dispatch]);

  if (!currentPost) {
    return (
      <div className={`min-h-screen ${bgColor} ${textColor} flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6941C6] mx-auto"></div>
          <p className="mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bgColor} ${textColor}`}>
      <div className="container mx-auto px-6 py-5 md:px-10 md:py-10 lg:px-25">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Article body */}
          <main className="lg:col-span-7 xl:col-span-8 order-2 lg:order-1">
            <PostDetail postId={currentPost.id} />
          </main>

          {/* Related posts sidebar */}
          <aside className="lg:col-span-5 xl:col-span-4 order-1 lg:order-0 self-start">
            <div className="inline-block mb-8">
              <h2 className="text-2xl font-semibold">Recent Blog Posts</h2>
            </div>
            <div className="sticky top-10">
              <div className="space-y-6">
                {relatedPosts.length > 0 ? (
                  relatedPosts.map((post) => (
                    <PostCard
                      key={post.id}
                      id={post.id}
                      coverImage={post.coverImage}
                      title={post.title}
                      author={post.author}
                      date={post.date}
                      day={post.day}
                      shortDescription={post.shortDescription}
                      categories={post.categories}
                      theme={theme as "light" | "dark"}
                    />
                  ))
                ) : (
                  <div className={`text-center py-10 ${textColor}`}>
                    <p className="text-lg">No related posts found</p>
                    <p className="text-sm mt-2">Try checking other categories</p>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* Newsletter call-to-action */}
        <div className="mt-12 flex justify-end order-3">
          <div className="w-full max-w-4xl">
            <NewsletterForm onSubscribe={handleSubscribe} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetailsPage;
