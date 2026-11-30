/* Documentação: comportamento e integrações específicas desta página. */
// Inicialização/interação global da página.
document.addEventListener("DOMContentLoaded", function () {
  const billingButtons = document.querySelectorAll("[data-billing]");
  const billingDescription = document.getElementById("billingDescription");
  const money = (value) =>
    value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  // Atualiza os valores exibidos para a modalidade de assinatura selecionada.
  function setBilling(mode) {
    billingButtons.forEach((button) => {
      const active = button.dataset.billing === mode;
      button.classList.toggle("btn-primary", active);
      button.classList.toggle("btn-outline-primary", !active);
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".subscription-price").forEach((price) => {
      const monthly = Number(price.dataset.monthly.replace(",", "."));
      const total = monthly * 12 * 0.85,
        equivalent = total / 12;
      price.innerHTML =
        mode === "annual"
          ? `${money(equivalent)}<span class="fs-6 fw-semibold">/mês</span><span class="price-detail">${money(total)} à vista via Pix ou boleto</span>`
          : `${money(monthly)}<span class="fs-6 fw-semibold">/mês</span><span class="price-detail">Taxa de agendamento no início</span>`;
    });
    if (billingDescription)
      billingDescription.textContent =
        mode === "annual"
          ? "Pagamento à vista via Pix ou boleto, com 15% de desconto sobre o valor de 12 mensalidades."
          : "No agendamento, pague apenas a taxa de agendamento. A próxima parcela será lançada e enviada no mês seguinte.";
  }
  billingButtons.forEach((button) =>
    button.addEventListener("click", () => setBilling(button.dataset.billing)),
  );
  setBilling("monthly");
  const year = document.getElementById("anoAtual");
  if (year) year.textContent = new Date().getFullYear();
  document
    .querySelectorAll("#menuPrincipal .nav-link")
    .forEach(function (link) {
      link.addEventListener("click", function () {
        const menu = document.getElementById("menuPrincipal");
        if (menu && menu.classList.contains("show") && window.bootstrap) {
          window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      });
    });
});
