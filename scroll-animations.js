document.addEventListener("DOMContentLoaded", () => {

  const elements = document.querySelectorAll(
    ".software-card, .cyber-card, .cyber-section-header"
  );

  // Respect accessibility preferences
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (
    reducedMotion ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("reveal-visible");

          observer.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -20px 0px"
    }
  );

  elements.forEach((element) => {

    element.classList.add(
      "scroll-reveal",
      "reveal-ready"
    );

    observer.observe(element);

  });

});