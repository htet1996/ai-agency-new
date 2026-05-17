import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";
const ADMIN = process.env.ADMIN_EMAIL ?? "";

function baseTemplate(title: string, body: string): string {
  return `<!DOCTYPE html><html><body style="background:#05091a;color:#e2e8f0;font-family:sans-serif;padding:32px"><div style="max-width:600px;margin:0 auto;background:#030712;border:1px solid #d4a84333;border-radius:16px;padding:32px"><h1 style="color:#d4a843;margin:0 0 16px">${title}</h1>${body}<p style="color:#64748b;font-size:12px;margin-top:24px">AI Agency</p></div></body></html>`;
}

export async function sendLeadNotification(data: {
  name: string;
  email: string;
  project_type?: string;
  budget?: string;
  message?: string;
}): Promise<void> {
  if (!ADMIN || !process.env.RESEND_API_KEY) return;
  const body = `<p><strong>Name:</strong> ${data.name}</p><p><strong>Email:</strong> ${data.email}</p><p><strong>Type:</strong> ${data.project_type ?? "N/A"}</p><p><strong>Budget:</strong> ${data.budget ?? "N/A"}</p><p><strong>Message:</strong> ${data.message ?? ""}</p>`;
  await resend.emails.send({
    from: FROM,
    to: ADMIN,
    subject: `New Lead: ${data.name}`,
    html: baseTemplate("New Lead Received", body),
  });
}

export async function sendPaymentNotification(data: {
  client_name: string;
  client_email: string;
  service?: string;
  amount?: string;
  payment_method?: string;
  transaction_id?: string;
}): Promise<void> {
  if (!ADMIN || !process.env.RESEND_API_KEY) return;
  const body = `<p><strong>Name:</strong> ${data.client_name}</p><p><strong>Email:</strong> ${data.client_email}</p><p><strong>Service:</strong> ${data.service ?? "N/A"}</p><p><strong>Amount:</strong> ${data.amount ?? "N/A"}</p><p><strong>Method:</strong> ${data.payment_method ?? "N/A"}</p><p><strong>TX ID:</strong> ${data.transaction_id ?? "N/A"}</p>`;
  await resend.emails.send({
    from: FROM,
    to: ADMIN,
    subject: `New Payment: ${data.client_name}`,
    html: baseTemplate("New Payment Request", body),
  });
}

export async function sendPaymentConfirmation(email: string, service: string): Promise<void> {
  if (!process.env.RESEND_API_KEY) return;
  const body = `<p>Your payment for <strong>${service}</strong> has been confirmed. We will contact you shortly to begin your project.</p>`;
  await resend.emails.send({
    from: FROM,
    to: email,
    subject: "Payment Confirmed - AI Agency",
    html: baseTemplate("Payment Confirmed!", body),
  });
}
