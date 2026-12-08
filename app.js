const methodDetails = {
  easypaisa: "Easypaisa checkout will open through an approved merchant integration. It is not connected in this demo.",
  jazzcash: "JazzCash checkout will open through an approved merchant integration. It is not connected in this demo.",
  card: "Visa card payments should use Stripe-hosted Checkout or Elements so Trust ME never handles raw card details. Not connected in this demo.",
  paypal: "PayPal checkout will redirect to PayPal after a merchant account and server integration are configured. Not connected in this demo.",
};

const form = document.querySelector("#payment-form");
const payButton = document.querySelector("#pay-button");
const providerNote = document.querySelector("#provider-note");
const methodInputs = document.querySelectorAll('input[name="payment-method"]');

methodInputs.forEach((input) => {
  input.addEventListener("change", () => {
    providerNote.textContent = methodDetails[input.value];
    payButton.disabled = false;
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const selected = document.querySelector('input[name="payment-method"]:checked');
  if (!selected) return;

  // Deliberately do not collect card numbers, CVVs, wallet PINs, or passwords here.
  // Connect this button to a trusted server endpoint that creates provider checkout sessions.
  providerNote.textContent = `${methodDetails[selected.value]} Please configure the merchant integration before accepting payments.`;
  payButton.textContent = "Payment provider not connected";
  payButton.disabled = true;
});
