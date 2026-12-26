// TechFix — formulário de orçamento e interações da interface.
// Configure o WhatsApp comercial com DDI + DDD + número, somente dígitos.
const TECHFIX_CONFIG = {
  whatsappNumber: "5563992563756"
};

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#quote-form");
  const feedback = document.querySelector("#form-feedback");
  const deviceSelect = document.querySelector("#device-type");
  const problemSelect = document.querySelector("#problem-type");
  const year = document.querySelector("#current-year");

  if (year) year.textContent = new Date().getFullYear();

  // Os atalhos do catálogo já deixam o formulário parcialmente preenchido.
  document.querySelectorAll("[data-service], [data-problem]").forEach((link) => {
    link.addEventListener("click", () => {
      const device = link.dataset.service;
      const problem = link.dataset.problem;

      if (device && deviceSelect) deviceSelect.value = device;
      if (problem && problemSelect) problemSelect.value = problem;
    });
  });

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (feedback) feedback.textContent = "";

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const device = String(data.get("device") || "").trim();
    const model = String(data.get("model") || "").trim();
    const problem = String(data.get("problem") || "").trim();
    const details = String(data.get("details") || "").trim();

    const message = [
      "Olá! Gostaria de solicitar um orçamento.",
      "",
      "*Nome:* " + name,
      "*Equipamento:* " + device,
      model ? "*Marca/modelo:* " + model : "",
      "*Problema:* " + problem,
      details ? "*Detalhes:* " + details : ""
    ].filter(Boolean).join("\n");

    const phone = String(TECHFIX_CONFIG.whatsappNumber || "").replace(/\D/g, "");
    if (!/^55\d{10,11}$/.test(phone)) {
      if (feedback) {
        feedback.textContent = "O formulário está pronto. Para abrir o WhatsApp, configure o número comercial no arquivo script.js.";
      }
      return;
    }

    const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
    const whatsappWindow = window.open(url, "_blank", "noopener,noreferrer");

    if (!whatsappWindow && feedback) {
      feedback.textContent = "O navegador bloqueou a nova janela. Permita pop-ups para este site e tente novamente.";
    }
  });
});
