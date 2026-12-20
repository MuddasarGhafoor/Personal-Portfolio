/* smooth scroll to a section of the page, without adding #section to the address */
export function scrollToSection(event: { preventDefault: () => void }, id: string) {
  event.preventDefault();
  const section = document.getElementById(id);
  const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (section) window.scrollTo({ top: section.offsetTop, behavior: isStill ? 'instant' : 'smooth' });
}
