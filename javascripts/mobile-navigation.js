(() => {
  const menu = document.getElementById("library-panel");
  document.querySelectorAll(".library-toggle").forEach((button) => {
    button.addEventListener("click", () => menu.showModal());
  });
  document.querySelectorAll("dialog").forEach((dialog) => {
    const outside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    let backdrop = false;
    dialog.addEventListener("pointerdown", (event) => {
      backdrop = outside(event);
    });
    dialog.addEventListener("click", (event) => {
      if (event.target.closest(".close, a") || (backdrop && outside(event)))
        dialog.close();
      backdrop = false;
    });
  });

  const search = document.querySelector(".search-toggle");
  search.addEventListener("keydown", (event) => {
    if (["Enter", " "].includes(event.key)) {
      event.preventDefault();
      search.click();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key !== "/" ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      event.target.closest("input, textarea, [contenteditable], dialog") ||
      document.getElementById("__search").checked
    )
      return;
    event.preventDefault();
    search.click();
  });
  document.getElementById("__search").addEventListener("change", (event) => {
    if (event.target.checked)
      requestAnimationFrame(() =>
        document.querySelector(".md-search__input").focus(),
      );
  });

  const homeLink = document.querySelector('.main-nav [aria-current="page"]');
  if (homeLink) {
    const sync = () => {
      const links = [...document.querySelectorAll(".main-nav a")];
      const selected =
        links.find((link) => link.hash === location.hash) || homeLink;
      for (const link of links) {
        if (link === selected)
          link.setAttribute(
            "aria-current",
            link === homeLink ? "page" : "location",
          );
        else link.removeAttribute("aria-current");
      }
    };
    window.addEventListener("hashchange", sync);
    sync();
  }
  const article = document.querySelector(".read-body article");
  if (!article) return;
  for (const pre of article.querySelectorAll(".highlight pre")) {
    const language = pre
      .closest(".highlight")
      .className.match(/language-([\w+-]+)/);
    pre.dataset.lang = language?.[1] || "code";
  }
  const compact = document.querySelector(".mobile-toc");
  const hero = article.querySelector(".airflow-article-hero");
  if (compact && hero) hero.after(compact);
  compact?.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (
      !link ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    compact.open = false;
    const target = document.getElementById(
      decodeURIComponent(link.hash.slice(1)),
    );
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  });

  const toc = document.querySelector(".toc");
  const bar = document.getElementById("progress");
  if (!toc || !bar) return;
  const headings = [...toc.querySelectorAll('a[href^="#"]:not(.back)')]
    .map((link) => ({
      link,
      heading: document.getElementById(decodeURIComponent(link.hash.slice(1))),
    }))
    .filter((item) => item.heading);
  if (!headings.length) return;
  let active;
  let scheduled = false;
  function track() {
    scheduled = false;
    const max = Math.max(
      1,
      document.documentElement.scrollHeight - innerHeight,
    );
    bar.style.width = Math.min(100, (scrollY / max) * 100) + "%";
    const current =
      scrollY >= max - 1
        ? headings.at(-1)
        : headings.findLast(
            (item) => item.heading.getBoundingClientRect().top <= 120,
          ) || headings[0];
    if (current === active) return;
    active?.link.removeAttribute("aria-current");
    active = current;
    active.link.setAttribute("aria-current", "location");
    const rect = active.link.getBoundingClientRect();
    const bounds = toc.getBoundingClientRect();
    if (rect.top < bounds.top || rect.bottom > bounds.bottom) {
      toc.scrollTop += rect.top - bounds.top - toc.clientHeight / 3;
    }
  }
  function schedule() {
    if (!scheduled) requestAnimationFrame(track);
    scheduled = true;
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  track();
})();
