# Contact enquiry configuration

The contact page posts to `/api/enquiry`, which sends an email using the Resend REST API.

Configure these **server-only** environment variables in the hosting platform (never prefix them with `NEXT_PUBLIC_`):

- `RESEND_API_KEY`: Resend API key
- `ENQUIRY_FROM_EMAIL`: Verified sending address for the approved domain (e.g. `enquiries@verified-domain.example`)
- `ENQUIRY_TO_EMAIL`: Set to the client's confirmed recipient mailbox, `Eternal.nriservices@gmail.com`, when email delivery is activated

Without the values, the API returns a clear 503 response and the page directs the customer to email/WhatsApp instead of silently losing submissions. Sending is not enabled by merging this PR alone.

## Production acceptance
1. Confirmed telephone / WhatsApp: +91 6381391163.
2. Confirmed office address: 191, 2nd Floor, West of Chord Road, Service Road, Bengaluru, Karnataka 560086, India.
3. Configure Resend verified domain and the three environment variables.
4. Test a valid enquiry end-to-end and verify receipt in the actual inbox. Validate error behaviour when email delivery fails.
5. Test mobile and keyboard navigation; ensure the form does not post duplicate submissions.
6. Add production-level rate limiting or CAPTCHA/WAF rules for abuse protection. The honeypot is a basic mitigation, not a substitute.
7. Approve a privacy notice/retention policy for collected personal data.

Do not merge or deploy without validation. The published phone, email, website, and office address were confirmed by the client.

## Temporary production release with form disabled

The Contact Us and Footer can be published before the live email integration by leaving `NEXT_PUBLIC_ENQUIRY_FORM_ENABLED` **unset** (default: disabled). In this mode the website shows working direct email and WhatsApp links and an explicit notice rather than an unusable form. The API also returns 503 while disabled.

When the client is ready to enable it, first configure the three mail environment variables above, validate delivery, install production spam protection, approve privacy wording, and only then set `NEXT_PUBLIC_ENQUIRY_FORM_ENABLED=true` and redeploy.
