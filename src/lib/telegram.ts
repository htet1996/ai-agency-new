const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

export async function send(text: string): Promise<void> {
  if (!TOKEN || !CHAT_ID) return;
  try {
    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "HTML" }),
    });
  } catch {
    // non-critical
  }
}

export async function notifyNewLead(data: {
  name: string;
  email: string;
  project_type?: string;
  budget?: string;
  message?: string;
}): Promise<void> {
  const text = `🆕 <b>New Lead</b>\n\n👤 ${data.name}\n📧 ${data.email}\n📋 ${data.project_type ?? "N/A"}\n💰 ${data.budget ?? "N/A"}\n\n${data.message ?? ""}`;
  await send(text);
}

export async function notifyPayment(data: {
  client_name: string;
  client_email: string;
  service?: string;
  amount?: string;
  payment_method?: string;
  transaction_id?: string;
}): Promise<void> {
  const text = `💳 <b>New Payment Request</b>\n\n👤 ${data.client_name}\n📧 ${data.client_email}\n🛠 ${data.service ?? "N/A"}\n💰 ${data.amount ?? "N/A"}\n🏦 ${data.payment_method ?? "N/A"}\n🔖 TX: ${data.transaction_id ?? "N/A"}`;
  await send(text);
}

export async function notifyPaymentConfirmed(email: string, service: string): Promise<void> {
  await send(`✅ <b>Payment Confirmed</b>\n\n📧 ${email}\n🛠 ${service}`);
}
