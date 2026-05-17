import { supabaseAdmin } from "@/lib/supabase-admin";
import { sendPaymentConfirmation } from "@/lib/resend";
import { notifyPaymentConfirmed } from "@/lib/telegram";

export async function POST(req: Request) {
  const adminEmail = req.headers.get("x-admin-email");
  if (adminEmail !== process.env.ADMIN_EMAIL) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { action, id, status } = body;

    switch (action) {
      case "confirm-payment": {
        const { data } = await supabaseAdmin
          .from("payment_requests")
          .update({ status: "confirmed" })
          .eq("id", id)
          .select()
          .single();
        if (data) {
          await Promise.allSettled([
            sendPaymentConfirmation(data.client_email, data.service ?? ""),
            notifyPaymentConfirmed(data.client_email, data.service ?? ""),
          ]);
        }
        break;
      }
      case "reject-payment": {
        await supabaseAdmin.from("payment_requests").update({ status: "rejected" }).eq("id", id);
        break;
      }
      case "update-lead": {
        await supabaseAdmin.from("leads").update({ status }).eq("id", id);
        break;
      }
      default:
        return Response.json({ error: "Unknown action" }, { status: 400 });
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
