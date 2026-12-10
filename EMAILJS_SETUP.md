# EmailJS contact form setup

The Contact form sends directly from the browser through `@emailjs/browser`; this project does not use a backend. Configure these Vite variables in the ignored root `.env` file (never commit that file):

```dotenv
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The EmailJS template must accept the exact parameters `name`, `email`, and `message`. Vite exposes `VITE_` values in the browser bundle, so only the EmailJS **public key** belongs here; never put an EmailJS private key or Gmail credentials in these variables. Restart the Vite dev server after changing `.env`.

The form trims and validates values, uses an offscreen honeypot, prevents concurrent submissions, and applies a 30-second cooldown after a provider-accepted submission. These are convenience controls only: browser code and LocalStorage can be inspected, bypassed, or cleared. They cannot reliably identify bots or protect an account by themselves. Keep EmailJS origin restrictions and provider rate limits enabled.

## Enable EmailJS CAPTCHA later

EmailJS documents reCAPTCHA v2 verification for templates. Register the deployed site domain with Google reCAPTCHA v2, add the client-side widget and send its solved token as `g-recaptcha-response`, then enable reCAPTCHA v2 verification in the EmailJS template settings and configure the corresponding secret in the EmailJS dashboard. Do not place the CAPTCHA secret in this app. Update the form to require a valid token before calling EmailJS when CAPTCHA is enabled. Consult the [EmailJS CAPTCHA instructions](https://www.emailjs.com/docs/user-guide/adding-captcha-verification/) and the [EmailJS abuse-prevention guidance](https://www.emailjs.com/docs/faq/does-emailjs-expose-my-account-to-spam/) when enabling it.

## Manual delivery check

After adding the three values to `.env` and restarting Vite, submit the form once with a real address you can check. Confirm the EmailJS request is accepted and the message reaches `aswinkrishna005@gmail.com`. Do not repeatedly submit while testing; the app applies a cooldown after success and EmailJS has its own limits.
