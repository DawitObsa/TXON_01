# TXON_01 — Professional Portfolio

A responsive full-stack portfolio with a professional contact workflow built using HTML, CSS, JavaScript, Node.js, Express, and Nodemailer.

## Contact delivery

The contact form sends a real email to **devaobsa@gmail.com**. The visitor's address is set as **Reply-To**, so replies go directly back to the sender.

Configure SMTP variables locally or in Render. For Gmail, enable two-step verification and create a Gmail App Password. Never commit the app password or a `.env` file.

```text
CONTACT_TO=devaobsa@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-sender@gmail.com
SMTP_PASS=your-16-character-app-password
SMTP_FROM=your-sender@gmail.com
```

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000. Check delivery configuration at http://localhost:3000/health.

## Required route

- `POST /send-message` validates the form and delivers the email.
- `GET /send-message` explains that the endpoint is POST-only.
- `GET /health` reports whether SMTP variables are configured.

## Safety

Credentials are read from environment variables. They are not stored in source control.
