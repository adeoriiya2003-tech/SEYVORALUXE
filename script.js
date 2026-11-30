const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
  menuToggle.innerHTML = `<i class="fa-solid fa-${isOpen ? "xmark" : "bars"}"></i>`;
});

const orderForm = document.querySelector("#order-form");

if (orderForm) {
  const categorySelect = document.querySelector("#order-category");
  const requestedCategory = new URLSearchParams(window.location.search).get(
    "category",
  );
  const matchingOption = [...categorySelect.options].find(
    (option) => option.textContent.trim() === requestedCategory,
  );
  if (matchingOption) categorySelect.value = matchingOption.value;

  orderForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!orderForm.reportValidity()) return;

    const formData = new FormData(orderForm);
    const values = Object.fromEntries(formData.entries());
    const inquiry = [
      "Hello SEYVORALUXE, I’d like to make an order inquiry.",
      "",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Style: ${values.category}`,
      `Needed by: ${values.date || "Not specified"}`,
      `Details: ${values.message}`,
    ].join("\n");
    const whatsappWindow = window.open(
      `https://wa.me/2349060296187?text=${encodeURIComponent(inquiry)}`,
      "_blank",
    );
    if (whatsappWindow) whatsappWindow.opener = null;
    const status = document.querySelector("#form-status");
    status.classList.remove("error");

    if (FORM_ENDPOINT.includes("YOUR_FORM_ID")) {
      status.textContent = whatsappWindow
        ? "Your inquiry is ready in WhatsApp. Press send there to reach the tailor."
        : "WhatsApp was blocked by your browser. Please use the WhatsApp contact link instead.";
      return;
    }

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (!response.ok)
        throw new Error("The inquiry service did not accept the submission.");
      status.textContent = whatsappWindow
        ? "Your inquiry was sent. Finish by pressing send in WhatsApp."
        : "The form was sent. WhatsApp was blocked; use the contact link to continue the conversation.";
    } catch {
      status.textContent = whatsappWindow
        ? "WhatsApp is ready. The form service could not be reached, so please send the inquiry in WhatsApp."
        : "The form service could not be reached. Please use the WhatsApp contact link instead.";
      status.classList.add("error");
    }
  });
}
