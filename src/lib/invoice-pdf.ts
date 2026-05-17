import jsPDF from "jspdf";

export interface InvoiceData {
  id: string;
  client_name: string;
  client_email: string;
  service: string;
  amount: string;
  status: string;
  created_at: string;
  payment_method?: string;
}

export function downloadInvoicePDF(inv: InvoiceData) {
  const doc = new jsPDF();
  const date = new Date(inv.created_at).toLocaleDateString();
  const isConfirmed = inv.status === "confirmed";

  doc.setFillColor(5, 9, 26);
  doc.rect(0, 0, 210, 40, "F");
  doc.setTextColor(212, 168, 67);
  doc.setFontSize(22);
  doc.text("AI Agency", 14, 20);
  doc.setFontSize(10);
  doc.setTextColor(200, 200, 200);
  doc.text("INVOICE", 160, 15);
  doc.text(`#${inv.id.slice(0, 8).toUpperCase()}`, 160, 22);
  doc.text(date, 160, 29);

  doc.setDrawColor(212, 168, 67);
  doc.setLineWidth(0.5);
  doc.line(14, 45, 196, 45);

  doc.setTextColor(60, 60, 60);
  doc.setFontSize(10);
  doc.text("Bill To:", 14, 55);
  doc.setTextColor(30, 30, 30);
  doc.setFontSize(12);
  doc.text(inv.client_name, 14, 63);
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(inv.client_email, 14, 70);

  if (isConfirmed) {
    doc.setFillColor(34, 197, 94);
    doc.setTextColor(255, 255, 255);
  } else {
    doc.setFillColor(251, 146, 60);
    doc.setTextColor(255, 255, 255);
  }
  doc.roundedRect(150, 52, 46, 10, 2, 2, "F");
  doc.setFontSize(8);
  doc.text(inv.status.toUpperCase(), 173, 59, { align: "center" });

  doc.setFillColor(5, 9, 26);
  doc.rect(14, 80, 182, 10, "F");
  doc.setTextColor(212, 168, 67);
  doc.setFontSize(9);
  doc.text("Service", 16, 87);
  doc.text("Method", 100, 87);
  doc.text("Amount", 170, 87);

  doc.setTextColor(40, 40, 40);
  doc.setFontSize(10);
  doc.text(inv.service, 16, 100);
  doc.text(inv.payment_method ?? "N/A", 100, 100);
  doc.setTextColor(212, 168, 67);
  doc.text(inv.amount, 170, 100);

  doc.setDrawColor(212, 168, 67);
  doc.line(14, 110, 196, 110);
  doc.setTextColor(40, 40, 40);
  doc.setFontSize(11);
  doc.text("Total:", 140, 120);
  doc.setTextColor(212, 168, 67);
  doc.setFontSize(14);
  doc.text(inv.amount, 170, 120);

  doc.setTextColor(120, 120, 120);
  doc.setFontSize(8);
  doc.text("Payment terms: Due upon receipt. Thank you for your business.", 14, 140);

  doc.setFillColor(5, 9, 26);
  doc.rect(0, 270, 210, 27, "F");
  doc.setTextColor(212, 168, 67);
  doc.setFontSize(10);
  doc.text("AI Agency — ai-powered digital solutions", 105, 283, { align: "center" });

  doc.save(`invoice-${inv.id.slice(0, 8)}.pdf`);
}
