const revealTargets = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 },
);

revealTargets.forEach((target) => revealObserver.observe(target));

document.addEventListener("pointermove", (event) => {
  document.documentElement.style.setProperty(
    "--cursor-x",
    `${event.clientX}px`,
  );
  document.documentElement.style.setProperty(
    "--cursor-y",
    `${event.clientY}px`,
  );
});

const form = document.querySelector(".lead-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.textContent = "Access request received";
  button.disabled = true;
});
