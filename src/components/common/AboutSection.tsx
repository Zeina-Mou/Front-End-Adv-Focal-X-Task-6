import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";

/**
 * "About" section on the home page.
 *
 * Exists as a real anchor target (`id="about"`) so the header's "About"
 * nav link actually scrolls somewhere instead of being a dead link with
 * no matching element.
 */
const AboutSection = () => {
  const { theme } = useSelector((state: RootState) => state.theme);
  const isDark = theme === "dark";
  const descColor = isDark ? "text-[#C0C5D0]" : "text-[#667085]";

  return (
    <section id="about" className="py-12 scroll-mt-24">
      <h2 className="text-2xl font-semibold mb-6">About</h2>
      <p className={`max-w-3xl leading-7 ${descColor}`}>
        Hi, I&apos;m the author of this blog. I write about design, product
        thinking, and lessons learned while building software. Replace this
        paragraph with your own bio, background, and links to your social
        profiles.
      </p>
    </section>
  );
};

export default AboutSection;
