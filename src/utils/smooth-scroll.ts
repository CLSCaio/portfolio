const HEADER_OFFSET = 64;

export function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (!element) return;

  const top =
    element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;

  window.scrollTo({ top, behavior: "smooth" });
}

export function handleSectionNav(
  event: React.MouseEvent<HTMLAnchorElement>,
  sectionId: string,
) {
  event.preventDefault();
  window.history.pushState(null, "", `#${sectionId}`);
  scrollToSection(sectionId);
}
