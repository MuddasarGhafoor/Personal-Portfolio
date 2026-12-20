/* smooth scroll to a section of the home page, without adding #section to the address.
   'home' is the top of any page */
export function scrollToSection(event: { preventDefault: () => void }, id: string) {
  event.preventDefault();
  const top = id === 'home' ? 0 : document.getElementById(id)?.offsetTop;
  const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (top !== undefined) window.scrollTo({ top, behavior: isStill ? 'instant' : 'smooth' });
}
