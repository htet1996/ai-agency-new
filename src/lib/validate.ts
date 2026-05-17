export function sanitize(str: unknown, max = 500): string {
  if (typeof str !== "string") return "";
  return str.trim().slice(0, max);
}

export function isEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const SPAM = ["viagra", "casino", "lottery", "bitcoin scam", "click here now"];

export function validateContact(body: Record<string, unknown>): string | null {
  if (body.website) return "Spam detected";
  const name = sanitize(body.name, 100);
  const email = sanitize(body.email, 200);
  const type = sanitize(body.type, 50);
  const budget = sanitize(body.budget, 50);
  const message = sanitize(body.message, 2000);
  if (!name || name.length < 2) return "Name is required";
  if (!isEmail(email)) return "Valid email is required";
  if (!type) return "Project type is required";
  if (!budget) return "Budget is required";
  if (!message || message.length < 10) return "Message must be at least 10 characters";
  const combined = `${name} ${email} ${message}`.toLowerCase();
  for (const word of SPAM) {
    if (combined.includes(word)) return "Message rejected";
  }
  return null;
}

export function validatePayment(body: Record<string, unknown>): string | null {
  const name = sanitize(body.client_name, 100);
  const email = sanitize(body.client_email, 200);
  const service = sanitize(body.service, 100);
  const method = sanitize(body.payment_method, 50);
  if (!name || name.length < 2) return "Name is required";
  if (!isEmail(email)) return "Valid email is required";
  if (!service) return "Service is required";
  if (!method) return "Payment method is required";
  return null;
}
