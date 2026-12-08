# Trust ME marketplace checkout starter

This repository currently contains a responsive checkout UI prototype with these payment choices:

- Easypaisa (local wallet)
- JazzCash (local wallet)
- Visa credit/debit cards through a Stripe-hosted checkout flow
- PayPal

## Run locally

Open `index.html` in a browser. This is a static demo; selecting a method does not charge a customer or start a real payment.

## Before accepting real payments

1. Register and verify merchant/business accounts with the providers available for your country and business type. Provider availability and supported currencies can vary.
2. Add a trusted backend to create and verify checkout sessions. Keep provider secret keys in server-side environment variables—never in browser JavaScript or a public repository.
3. For Visa, use Stripe-hosted Checkout (or another PCI-compliant provider integration); do not collect or store card numbers/CVV in this page.
4. Implement signed webhook verification, idempotency, payment status handling, refunds, and booking confirmation before treating a booking as paid.
5. Confirm local-provider API/merchant integration requirements directly with Easypaisa and JazzCash. PayPal availability for receiving business payments also depends on the merchant's country.

The current button is intentionally a demo placeholder and must not be presented as a live payment flow until the server integrations and verification are implemented.
