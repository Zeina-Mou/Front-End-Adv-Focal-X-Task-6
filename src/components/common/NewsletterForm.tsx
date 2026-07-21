import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { NewsletterFormProps } from "../../types";

/**
 * Email subscription form with sensible copy defaults. Calls
 * `onSubscribe` with the entered email on submit and clears the field.
 */
const NewsletterForm = ({
  badge = "Newlatters",
  title = "Stories and interviews",
  description = "Subscribe to learn about new product features, the latest in technology, solutions, and updates.",
  placeholder = "Enter your email",
  buttonText = "Subscribe",
  privacyText = "We care about your data in our",
  privacyLinkText = "privacy policy",
  onSubscribe,
}: NewsletterFormProps) => {
  const [email, setEmail] = useState("");
  const { theme } = useSelector((state: RootState) => state.theme);

  const isDark = theme === "dark";
  const bgColor = isDark ? "bg-[#090D1F]" : "bg-white";
  const textColor = isDark ? "text-white" : "text-[#1A1A1A]";
  const descColor = isDark ? "text-[#C0C5D0]" : "text-[#667085]";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && onSubscribe) {
      onSubscribe(email);
      setEmail("");
    }
  };

  return (
    <section className={`w-full ${bgColor} ${textColor} py-8 md:py-20 lg:py-24`}>
      <div className="mx-auto px-6 md:px-10 lg:px-25 max-w-4xl">
        {/* Badge */}
        <div className="flex justify-center mb-4">
          <span className="inline-block font-semibold text-[#7F56D9]">{badge}</span>
        </div>

        {/* Title */}
        <h2 className={`text-5xl font-semibold md:text-center mb-4 ${textColor}`}>{title}</h2>

        {/* Description */}
        <p className={`text-xl font-normal md:text-center mb-8 md:mb-10 ${descColor}  mx-auto`}>
          {description}
        </p>

        {/* Subscription form */}
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto mb-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            required
            className="flex-1 px-4 py-3 rounded-lg bg-white border border-[#D0D5DD] placeholder:text-[#667085] focus:outline-none focus:ring-2 focus:ring-[#6941C6] transition-all"
          />
          <button
            type="submit"
            className="w-fit px-6 py-3 text-white bg-[#7F56D9] border border-[#7F56D9] font-medium rounded-lg transition-colors duration-200 cursor-pointer "
          >
            {buttonText}
          </button>
        </form>

        {/* Privacy note */}
        <div className="max-w-xl mx-auto">
          <p className={`text-sm font-normal text-left ${descColor}`}>
            {privacyText} <span className="underline">{privacyLinkText}</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterForm;
