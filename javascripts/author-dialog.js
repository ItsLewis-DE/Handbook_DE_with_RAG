(() => {
  const dialog = document.getElementById("letters");
  if (!dialog) return;
  const pages = dialog.querySelectorAll(".airmail");
  for (const button of document.querySelectorAll("[data-letter]")) {
    button.addEventListener("click", () => {
      const selected = Number(button.dataset.letter);
      pages.forEach((page, index) => {
        page.hidden = selected !== index;
      });
      dialog.setAttribute("aria-labelledby", "letter-" + selected);
      if (!dialog.open) dialog.showModal();
      dialog.querySelector(".close").focus({ preventScroll: true });
      dialog.scrollTop = 0;
    });
  }
})();
