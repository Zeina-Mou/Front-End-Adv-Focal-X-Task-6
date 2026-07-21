import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import PostList from "../components/posts/PostList";
import NewsletterForm from "../components/common/NewsletterForm";

/** Dedicated newsletter page: subscription form followed by the post listing. */
const NewsletterPage = () => {
  const { theme } = useSelector((state: RootState) => state.theme);

  const isDark = theme === "dark";
  const textColor = isDark ? "text-white" : "text-[#1A1A1A]";
  const bgColor = isDark ? "bg-[#090D1F]" : "bg-white";

  const handleSubscribe = (email: string) => {
    alert(`Thank you for subscribing with ${email}!`);
  };

  return (
    <div className={`px-6 md:px-10 lg:px-25 ${textColor} ${bgColor}`}>
      <NewsletterForm onSubscribe={handleSubscribe} />
      <PostList />
    </div>
  );
};

export default NewsletterPage;
