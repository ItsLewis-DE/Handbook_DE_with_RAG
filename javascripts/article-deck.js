(() => {
  const deck = document.querySelector(".terminal");
  if (!deck) return;
  const cards = deck.querySelectorAll(".deck-slide");
  if (cards.length < 2) return;
  let index = 0;
  function turn(step) {
    cards[index].hidden = true;
    index = (index + step + cards.length) % cards.length;
    cards[index].hidden = false;
    deck.querySelector("#number b").textContent = String(index + 1).padStart(
      2,
      "0",
    );
    if (
      deck.contains(document.activeElement) &&
      document.activeElement.closest("[hidden]")
    )
      deck.focus();
  }
  deck.querySelector(".arrows").hidden = false;
  for (const button of deck.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => turn(Number(button.dataset.step)));
  }
  deck.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      turn(event.key === "ArrowLeft" ? -1 : 1);
    } else if (event.key === "Enter" && event.target === deck) {
      turn(1);
    }
  });
  let start;
  deck.addEventListener("pointerdown", (event) => {
    if (event.button || !event.isPrimary || event.target.closest("button, a"))
      return;
    start = event;
    deck.setPointerCapture(event.pointerId);
  });
  deck.addEventListener("pointerup", (event) => {
    if (event.pointerId !== start?.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy))) turn(dx < 0 ? 1 : -1);
  });
  deck.addEventListener("pointercancel", () => {
    start = null;
  });
})();
