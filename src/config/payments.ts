export interface PaymentMethod {
  id: string;
  name: string;
  type: "bank" | "mobile" | "crypto";
  icon: string;
  color: string;
  accounts: { label: string; value: string }[];
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: "kbz-bank", name: "KBZ Bank", type: "bank", icon: "🏦", color: "#E30613", accounts: [{ label: "Account Name", value: "YOUR NAME" }, { label: "Account No.", value: "0000000000000" }] },
  { id: "aya-bank", name: "AYA Bank", type: "bank", icon: "🏦", color: "#0066B8", accounts: [{ label: "Account Name", value: "YOUR NAME" }, { label: "Account No.", value: "0000000000000" }] },
  { id: "cb-bank", name: "CB Bank", type: "bank", icon: "🏦", color: "#003087", accounts: [{ label: "Account Name", value: "YOUR NAME" }, { label: "Account No.", value: "0000000000000" }] },
  { id: "kbz-pay", name: "KBZ Pay", type: "mobile", icon: "📱", color: "#E30613", accounts: [{ label: "Phone", value: "09xxxxxxxxx" }] },
  { id: "wave-pay", name: "Wave Pay", type: "mobile", icon: "📱", color: "#00B0F0", accounts: [{ label: "Phone", value: "09xxxxxxxxx" }] },
  { id: "aya-pay", name: "AYA Pay", type: "mobile", icon: "📱", color: "#0066B8", accounts: [{ label: "Phone", value: "09xxxxxxxxx" }] },
  { id: "cb-pay", name: "CB Pay", type: "mobile", icon: "📱", color: "#003087", accounts: [{ label: "Phone", value: "09xxxxxxxxx" }] },
  { id: "usdt", name: "USDT TRC-20", type: "crypto", icon: "₮", color: "#26A17B", accounts: [{ label: "Wallet Address", value: "TYourWalletAddressHere" }] },
];

export const SERVICES = [
  { id: "starter", name: "Starter", price: "$500", priceEn: "$500" },
  { id: "pro", name: "Pro", price: "$1,200", priceEn: "$1,200" },
  { id: "agency", name: "Agency", price: "$2,500", priceEn: "$2,500" },
];
