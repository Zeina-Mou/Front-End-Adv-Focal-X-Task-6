import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { selectRecentPosts } from "../features/posts/postsSlice";
import PageHero from "../components/common/PageHero";
import PostCard from "../components/posts/PostCard";
import PostList from "../components/posts/PostList";
import ProjectsSection from "../components/common/ProjectsSection";
import AboutSection from "../components/common/AboutSection";

/**
 * Home page: hero banner, a curated layout of the 4 most recent posts,
 * followed by the full paginated post listing.
 */
const LandingPage = () => {
  const { theme } = useSelector((state: RootState) => state.theme);
  const recentPosts = useSelector(selectRecentPosts);

  const isDark = theme === "dark";
  const textColor = isDark ? "text-white" : "text-[#1A1A1A]";
  const bgColor = isDark ? "bg-[#090D1F]" : "bg-white";

  return (
    <div className={`px-6 md:px-10 lg:px-25 ${textColor} ${bgColor}`}>
      {/* Hero */}
      <section className="py-5 md:py-7 lg:py-10">
        <PageHero title="THE BLOG" />
      </section>

      <section className="pb-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">Recent blog posts</h2>
        </div>

        {/* First post on the left, second and third stacked on the right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {recentPosts[0] && (
            <PostCard
              id={recentPosts[0].id}
              coverImage={recentPosts[0].coverImage}
              title={recentPosts[0].title}
              author={recentPosts[0].author}
              date={recentPosts[0].date}
              shortDescription={recentPosts[0].shortDescription}
              categories={recentPosts[0].categories}
              theme={theme as "light" | "dark"}
            />
          )}

          <div className="flex flex-col gap-6">
            {recentPosts[1] && (
              <PostCard
                id={recentPosts[1].id}
                coverImage={recentPosts[1].coverImage}
                title={recentPosts[1].title}
                author={recentPosts[1].author}
                date={recentPosts[1].date}
                shortDescription={recentPosts[1].shortDescription}
                categories={recentPosts[1].categories}
                theme={theme as "light" | "dark"}
                horizontal={true}
                size="small"
              />
            )}

            {recentPosts[2] && (
              <PostCard
                id={recentPosts[2].id}
                coverImage={recentPosts[2].coverImage}
                title={recentPosts[2].title}
                author={recentPosts[2].author}
                date={recentPosts[2].date}
                shortDescription={recentPosts[2].shortDescription}
                categories={recentPosts[2].categories}
                theme={theme as "light" | "dark"}
                horizontal={true}
                size="small"
              />
            )}
          </div>
        </div>

        {/* Fourth post: full-width horizontal card */}
        {recentPosts[3] && (
          <PostCard
            id={recentPosts[3].id}
            coverImage={recentPosts[3].coverImage}
            title={recentPosts[3].title}
            author={recentPosts[3].author}
            date={recentPosts[3].date}
            shortDescription={recentPosts[3].shortDescription}
            categories={recentPosts[3].categories}
            theme={theme as "light" | "dark"}
            horizontal={true}
            size="large"
          />
        )}
      </section>

      <ProjectsSection />
      <AboutSection />

      <section>
        <PostList />
      </section>
    </div>
  );
};

export default LandingPage;
