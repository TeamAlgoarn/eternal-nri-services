# Contact enquiry configuration

The contact page posts to `/api/enquiry`, which sends an email using the Resend REST API.

Configure these **server-only** environment variables in the hosting platform (never prefix them with `NEXT_PUBLIC_`):

- `RESEND_API_KEY`: Resend API key
- `ENQUIRY_FROM_EMAIL`: Verified sending address for the approved domain (e.g. `enquiries@verified-domain.example`)
- `ENQUIRY_TO_EMAIL`: The client's confirmed recipient mailbox

Without the values, the API returns a clear 503 response and the page directs the customer to email/WhatsApp instead of silently losing submissions. Sending is not enabled by merging this PR alone.

## Production acceptance
1. Confirm with Sunil the official phone number: supplied requirement uses +91 6381391162; an earlier document also mentions +91 6381391163.
2. Confirm the complete Bengaluru street address before displaying it.
3. Configure Resend verified domain and the three environment variables.
4. Test a valid enquiry end-to-end and verify receipt in the actual inbox. Validate error behaviour when email delivery fails.
5. Test mobile and keyboard navigation; ensure the form does not post duplicate submissions.
6. Add production-level rate limiting or CAPTCHA/WAF rules for abuse protection. The honeypot is a basic mitigation, not a substitute.
7. Approve a privacy notice/retention policy for collected personal data.

Do not merge or deploy without validation. No physical address has been invented.
