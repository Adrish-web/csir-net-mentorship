export const scrollToElement = (id, block = "start") => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block });
};

export const scrollToHash = (hash, block = "start") => {
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: "smooth", block });
};

export const highlightElement = (id, ringColor = "cyan-500", duration = 2000) => {
  const el = document.getElementById(id);
  if (!el) return;
  const shadowColor = ringColor === "yellow-500"
    ? "shadow-[0_0_30px_rgba(234,179,8,0.4)]"
    : "shadow-[0_0_30px_rgba(6,182,212,0.4)]";
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.add("ring-2", `ring-${ringColor}`, shadowColor);
  setTimeout(() => el.classList.remove("ring-2", `ring-${ringColor}`, shadowColor), duration);
};
