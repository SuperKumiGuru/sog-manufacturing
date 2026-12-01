const form = document.querySelector("#enquiry");
const status = document.querySelector("#form-status");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const company = String(data.get("company") || "").trim();
  const telephone = String(data.get("telephone") || "").trim();
  const kind = String(data.get("kind") || "").trim();
  const quantity = String(data.get("quantity") || "").trim();

  if (!name || !email || !message) {
    status.textContent = "Add your name, email and a short note. That is enough to start.";
    return;
  }

  const body = [
    `Name: ${name}`,
    `Company: ${company || "-"}`,
    `Telephone: ${telephone || "-"}`,
    `Email: ${email}`,
    `Work: ${kind || "-"}`,
    `Quantity: ${quantity || "-"}`,
    "",
    message,
  ].join("\n");

  status.textContent =
    "Opening your email. If nothing appears, write to info@sogmanufacturing.co.uk.";

  const subject = `Workshop enquiry from ${name}`;
  window.location.href = `mailto:info@sogmanufacturing.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
