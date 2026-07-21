import type { RootState } from "../../app/store";
import { useSelector } from "react-redux";

/** Placeholder project entries. Replace with real project data. */
const PROJECTS = [
  {
    title: "Project One",
    description: "A short description of what this project does and the problem it solves.",
    tag: "Web App",
  },
  {
    title: "Project Two",
    description: "A short description of what this project does and the problem it solves.",
    tag: "Mobile",
  },
  {
    title: "Project Three",
    description: "A short description of what this project does and the problem it solves.",
    tag: "Open Source",
  },
];

/**
 * "Projects" section on the home page.
 *
 * Exists as a real anchor target (`id="projects"`) so the header's
 * "Projects" nav link actually scrolls somewhere instead of being a
 * dead link with no matching element.
 */
const ProjectsSection = () => {
  const { theme } = useSelector((state: RootState) => state.theme);
  const isDark = theme === "dark";
  const descColor = isDark ? "text-[#C0C5D0]" : "text-[#667085]";
  const cardBorder = isDark ? "border-white/10" : "border-black/10";

  return (
    <section id="projects" className="py-12 scroll-mt-24">
      <h2 className="text-2xl font-semibold mb-8">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <div key={project.title} className={`flex flex-col gap-3 rounded-lg border ${cardBorder} p-5`}>
            <span className="w-fit rounded-full px-3 py-1 text-xs font-medium text-[#6941C6] bg-[#F9F5FF]">
              {project.tag}
            </span>
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className={`text-sm leading-6 ${descColor}`}>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
