// Rend le message HL7 du haut de page lisible : chaque champ annoté se décode au survol, au toucher ou au clavier.
(() => {
  document.documentElement.classList.add("js");

  const fields = Array.from(document.querySelectorAll(".msg .f"));
  const reader = {};
  document.querySelectorAll("[data-reader]").forEach((el) => {
    reader[el.dataset.reader] = el;
  });
  if (!fields.length || !reader.ref) return;

  // MSH-7 : horodatage HL7 de la visite, au format AAAAMMJJHHMM.
  const stampEl = document.querySelector(".msg [data-now]");
  if (stampEl) {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    stampEl.textContent =
      `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}`;
  }

  let current = fields.find((f) => f.dataset.ref === "MSH-9") || fields[0];

  function show(field) {
    if (current) {
      current.classList.remove("is-active");
      current.tabIndex = -1;
    }
    current = field;
    field.classList.add("is-active");
    field.tabIndex = 0;
    reader.ref.textContent = field.dataset.ref;
    reader.name.textContent = field.dataset.name;
    reader.value.textContent = field.textContent;
    reader.note.textContent = field.dataset.note;
  }

  const last = fields.length - 1;
  fields.forEach((field, i) => {
    field.setAttribute("role", "button");
    field.setAttribute("aria-label", `${field.dataset.ref}, ${field.dataset.name}`);
    field.tabIndex = -1;

    field.addEventListener("mouseenter", () => show(field));
    field.addEventListener("click", () => show(field));
    field.addEventListener("focus", () => show(field));
    field.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = fields[i === last ? 0 : i + 1];
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = fields[i === 0 ? last : i - 1];
      else if (e.key === "Home") next = fields[0];
      else if (e.key === "End") next = fields[last];
      if (next) {
        e.preventDefault();
        next.focus();
      }
    });
  });

  reader.ref.closest(".reader").setAttribute("aria-atomic", "true");
  show(current);
})();
