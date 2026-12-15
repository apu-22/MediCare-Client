import nodemailer, { type Transporter } from "nodemailer";

type AuthEmailType = "welcome" | "login";

let transporter: Transporter | null = null;

function getTransporter(): Transporter {
  if (transporter) return transporter;

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error(
      "SMTP_USER and SMTP_PASS environment variables must be set.",
    );
  }

  const port = Number(process.env.SMTP_PORT || 465);

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });

  return transporter;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Send registration welcome or login alert emails via Nodemailer SMTP.
 */
export async function sendAuthEmail({
  to,
  name,
  type,
}: {
  to: string;
  name: string;
  type: AuthEmailType;
}) {
  const safeName = escapeHtml(name || "User");
  const isWelcome = type === "welcome";

  const subject = isWelcome
    ? "Welcome to Medicare!"
    : "New Login Alert - Medicare";

  const html = isWelcome
    ? `
      <h2>Welcome to Medicare, ${safeName}!</h2>
      <p>Your account has been successfully created.</p>
      <p>Thank you for joining us.</p>
      <p>Regards,<br/>Medicare Team</p>
    `
    : `
      <h2>Hello ${safeName},</h2>
      <p>A successful login to your Medicare account was detected.</p>
      <p>If this wasn't you, please secure your account.</p>
      <p>Regards,<br/>Medicare Team</p>
    `;

  const from =
    process.env.SMTP_FROM || `MediCare <${process.env.SMTP_USER}>`;

  return getTransporter().sendMail({
    from,
    to,
    subject,
    html,
  });
}
