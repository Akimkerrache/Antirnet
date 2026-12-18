const nodemailer = require("nodemailer");

let transporter;

function getTransporter() {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS } = process.env;
  const port = Number(EMAIL_PORT);

  if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASS) {
    throw new Error(
      "Email service is not configured; EMAIL_HOST, EMAIL_USER, and EMAIL_PASS are required",
    );
  }

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Email service requires a valid EMAIL_PORT");
  }

  if (!transporter) {
    const password =
      EMAIL_HOST.toLowerCase() === "smtp.gmail.com"
        ? EMAIL_PASS.replace(/\s/g, "")
        : EMAIL_PASS;

    transporter = nodemailer.createTransport({
      host: EMAIL_HOST,
      port,
      secure: port === 465,
      requireTLS: port === 587,
      auth: {
        user: EMAIL_USER,
        pass: password,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });
  }

  return transporter;
}

async function sendEmail({ to, subject, text, html }) {
  if (!to || !subject || (!text && !html)) {
    throw new Error("Email recipient, subject, and message content are required");
  }

  const { EMAIL_USER, EMAIL_FROM } = process.env;

  return getTransporter().sendMail({
    from: EMAIL_FROM || `"Antirnet" <${EMAIL_USER}>`,
    to,
    subject,
    text,
    html,
  });
}

module.exports = { sendEmail };
