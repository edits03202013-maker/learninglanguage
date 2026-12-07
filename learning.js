(() => {
  document.querySelectorAll("[data-speak]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(button.dataset.speak);
      const language = document.querySelector("[data-course]")?.dataset.course;
      utterance.lang = ({ en: "en-US", ru: "ru-RU", de: "de-DE", fr: "fr-FR", es: "es-ES", tr: "tr-TR", ja: "ja-JP", ko: "ko-KR", uz: "uz-UZ" })[language] || "en-US";
      window.speechSynthesis.speak(utterance);
    });
  });
  const meaningToggle = document.querySelector("[data-meaning-toggle]");
  meaningToggle?.addEventListener("click", () => {
    const vocabulary = document.querySelector(".vocabulary-section");
    const hidden = vocabulary.classList.toggle("meanings-hidden");
    meaningToggle.textContent = hidden ? "Ma’nolarni ko‘rsatish" : "Ma’nolarni yashirish";
    meaningToggle.setAttribute("aria-pressed", String(hidden));
  });
})();
