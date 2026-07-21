import { PiSunDimBold } from "react-icons/pi";
import { TbMoon } from "react-icons/tb";
import type { ThemeSwitchProps } from "../../types";

/**
 * A pill-shaped light/dark theme switch with sun and moon icons.
 * Purely presentational — the parent decides what `onToggle` does.
 */
const ThemeSwitch = ({ isDark, onToggle }: ThemeSwitchProps) => {
  return (
    <button
      onClick={onToggle}
      className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${
        isDark ? "bg-white" : "bg-[#090D1F]"
      }`}
    >
      <span
        className={`inline-block h-6 w-6 rounded-full transition-transform z-2 ${
          isDark ? "translate-x-8 bg-[#090D1F]" : "translate-x-2 bg-white"
        }`}
      />

      <span className="absolute left-2 text-[#090D1F]">
        <PiSunDimBold />
      </span>

      <span className="absolute right-2 text-white">
        <TbMoon />
      </span>
    </button>
  );
};

export default ThemeSwitch;
