import type { PageHeroProps } from "../../types";

/** Large centered banner title used at the top of the home page. */
const PageHero = ({ title }: PageHeroProps) => {
  return (
    <div className="text-center">
      <p className="border-t border-b text-[52px] md:text-[130px] lg:text-[220px] font-bold">
        {title}
      </p>
    </div>
  );
};

export default PageHero;
