import { getIP, rateLimit } from "@/lib/rate-limit";
import { validateContact, sanitize } from "@/lib/validate";
import { supabase } from "@/lib/supabase";
import { sendLeadNotification } from "@/lib/resend";
import { notifyNewLead } from "@/lib/telegram";

export async function POST(req: Request) {
  const ip = getIP(req);
  const rl = rateLimit(`contact:${ip}`, 5, 600000);
  if (!rl.success) {
    return Response.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const error = validateContact(body);
    if (error) return Response.json({ error }, { status: 400 });

    const data = {
      name: sanitize(body.name, 100),
      email: sanitize(body.email, 200),
      project_type: sanitize(body.type, 50),
      budget: sanitize(body.budget, 50),
      message: sanitize(body.message, 2000),
    };

    const { error: dbError } = await supabase.from("leads").insert(data);
    if (dbError) return Response.json({ error: "Failed to save lead" }, { status: 500 });

    await Promise.allSettled([
      sendLeadNotification(data),
      notifyNewLead(data),
    ]);

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
