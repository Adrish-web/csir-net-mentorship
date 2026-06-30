import { motion } from "framer-motion";
import { fadeUp } from "../../lib/animations";

export const SectionHeader = ({ eyebrow, eyebrowColor = "text-cyan-400", eyebrowIcon, title, highlight, highlightGradient = "from-cyan-300 to-emerald-300", description, children }) => {
  return (
    <motion.div {...fadeUp} className="max-w-3xl">
      <span className={`text-xs sm:text-sm uppercase tracking-[0.25em] font-medium ${eyebrowColor} flex items-center gap-2`}>
        {eyebrowIcon}
        {eyebrow}
      </span>
      <h2 className="font-display mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
        {title}{" "}
        {highlight && (
          <span className={`bg-gradient-to-r ${highlightGradient} bg-clip-text text-transparent`}>
            {highlight}
          </span>
        )}
        {children}
      </h2>
      {description && (
        <p className="mt-5 text-base md:text-lg text-slate-300 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
};
