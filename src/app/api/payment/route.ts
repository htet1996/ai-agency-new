import { getIP, rateLimit } from "@/lib/rate-limit";
import { validatePayment, sanitize } from "@/lib/validate";
import { supabase } from "@/lib/supabase";
import { sendPaymentNotification } from "@/lib/resend";
import { notifyPayment } from "@/lib/telegram";

export async function POST(req: Request) {
  const ip = getIP(req);
  const rl = rateLimit(`payment:${ip}`, 3, 600000);
  if (!rl.success) {
    return Response.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const error = validatePayment(body);
    if (error) return Response.json({ error }, { status: 400 });

    const data = {
      client_name: sanitize(body.client_name, 100),
      client_email: sanitize(body.client_email, 200),
      service: sanitize(body.service, 100),
      amount: sanitize(body.amount, 50),
      payment_method: sanitize(body.payment_method, 50),
      transaction_id: sanitize(body.transaction_id, 100),
      notes: sanitize(body.notes, 500),
      screenshot_url: sanitize(body.screenshot_url, 500),
    };

    const { error: dbError } = await supabase.from("payment_requests").insert(data);
    if (dbError) return Response.json({ error: "Failed to save payment" }, { status: 500 });

    await Promise.allSettled([
      sendPaymentNotification(data),
      notifyPayment(data),
    ]);

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
