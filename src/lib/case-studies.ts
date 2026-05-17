export interface CaseStudy {
  slug: string;
  title: string;
  titleMy: string;
  client: string;
  industry: string;
  service: string;
  result: string;
  resultMy: string;
  excerpt: string;
  excerptMy: string;
  challenge: string;
  challengeMy: string;
  solution: string;
  solutionMy: string;
  outcomes: string[];
  outcomesMy: string[];
  metrics: { label: string; value: string }[];
  date: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "yangon-retail-ecommerce",
    title: "Yangon Retail Co. — E-Commerce Launch in 3 Days",
    titleMy: "Yangon Retail Co. — ၃ ရက်အတွင်း E-Commerce စတင်မှု",
    client: "Yangon Retail Co.",
    industry: "Retail",
    service: "Website",
    result: "40% increase in online orders",
    resultMy: "အွန်လိုင်းအော်ဒါ ၄၀% တိုး",
    excerpt: "A bilingual Next.js store with KBZ Pay integration and AI-generated product descriptions.",
    excerptMy: "KBZ Pay နှင့် AI ထုတ်ကုန် ဖော်ပြချက်များပါသော နှစ်ဘာသာ Next.js စတိုး။",
    challenge: "The client had no online presence and needed to launch before a major holiday sale with only a product spreadsheet.",
    challengeMy: "ဖောက်သည်တွင် အွန်လိုင်းမရှိပြီး ရုံးပိတ်ရက်မတိုင်မီ စတင်ရန် လိုအပ်သည်။",
    solution: "We used Claude AI to generate product copy in EN/MY, built a Next.js storefront with Supabase inventory, and integrated payment instructions for KBZ Pay and Wave Pay.",
    solutionMy: "Claude AI ဖြင့် ထုတ်ကုန်အကြောင်းအရာ ထုတ်လုပ်ပြီး Next.js စတိုး တည်ဆောက်ခဲ့သည်။",
    outcomes: [
      "Launched in 3 business days",
      "120 products uploaded with AI descriptions",
      "Mobile-first design with 98 Lighthouse score",
    ],
    outcomesMy: [
      "လုပ်ငန်းရက် ၃ ရက်အတွင်း စတင်မှု",
      "ထုတ်ကုန် ၁၂၀ ခု AI ဖော်ပြချက်ဖြင့်",
      "Lighthouse 98 ရမှတ်",
    ],
    metrics: [
      { label: "Delivery", value: "3 days" },
      { label: "Products", value: "120" },
      { label: "Order Growth", value: "+40%" },
    ],
    date: "2025-03-01",
  },
  {
    slug: "mandalay-logistics-automation",
    title: "Mandalay Logistics — n8n Workflow Automation",
    titleMy: "Mandalay Logistics — n8n Workflow အလိုအလျောက်လုပ်ငန်းစဉ်",
    client: "Mandalay Logistics",
    industry: "Logistics",
    service: "Automation",
    result: "15 hours saved per week",
    resultMy: "အပတ်စဉ် ၁၅ နာရီ ချွေတာ",
    excerpt: "Automated shipment tracking, Telegram alerts, and daily reports across 3 warehouses.",
    excerptMy: "ပို့ဆောင်မှု ခြေရာခံခြင်း၊ Telegram အကြောင်းကြားချက်နှင့် နေ့စဉ် အစီရင်ခံစာများ။",
    challenge: "Staff manually updated spreadsheets and sent Telegram messages for every shipment — causing delays and errors.",
    challengeMy: "ဝန်ထမ်းများသည် လက်ဖြင့် spreadsheet နှင့် Telegram ပို့ကြသည်။",
    solution: "We deployed n8n workflows connecting their Google Sheets, Telegram bot, and email — with error handling and retry logic.",
    solutionMy: "Google Sheets၊ Telegram နှင့် email ချိတ်ဆက်သော n8n workflow များ တပ်ဆင်ခဲ့သည်။",
    outcomes: [
      "15 hours/week saved on manual updates",
      "Zero missed shipment alerts in 60 days",
      "Self-hosted on client VPS for data privacy",
    ],
    outcomesMy: [
      "အပတ်စဉ် ၁၅ နာရီ ချွေတာ",
      "၆၀ ရက်အတွင်း လွတ်သွားသော အကြောင်းကြားချက် မရှိ",
      "ဒေတာ ကိုယ်ပိုင်လုံခြုံမှုအတွက် VPS တွင် host",
    ],
    metrics: [
      { label: "Time Saved", value: "15h/wk" },
      { label: "Workflows", value: "8" },
      { label: "Error Rate", value: "-95%" },
    ],
    date: "2025-02-10",
  },
  {
    slug: "techstart-ai-assistant",
    title: "TechStart MM — Bilingual AI Sales Assistant",
    titleMy: "TechStart MM — နှစ်ဘာသာ AI ရောင်းအားလက်ထောက်",
    client: "TechStart MM",
    industry: "SaaS",
    service: "AI Bot",
    result: "3x more qualified leads",
    resultMy: "အရည်အသွေးရှိ lead ၃ ဆ တိုး",
    excerpt: "A Claude-powered chat widget that qualifies leads and books Calendly calls automatically.",
    excerptMy: "Lead အရည်အသွေးစစ်ဆေးပြီး Calendly ခေါ်ဆိုမှု အလိုအလျောက်ချိန်းသော chat widget။",
    challenge: "The sales team couldn't respond to website inquiries fast enough, losing leads to competitors.",
    challengeMy: "ရောင်းအားအဖွဲ့သည် ဝက်ဘ်ဆိုဒ် မေးမြန်းချက်များကို အမြန်တုံ့ပြန်မရပါ။",
    solution: "We built a custom AI assistant with RAG over their pricing docs, bilingual support, and Calendly booking integration.",
    solutionMy: "စျေးနှုန်းစာရွက်စာတမ်းများပေါ် RAG၊ နှစ်ဘာသာနှင့် Calendly ချိတ်ဆက်မှု ပါဝင်သည်။",
    outcomes: [
      "3x qualified leads in first month",
      "24/7 instant responses in EN/MY",
      "30% reduction in support tickets",
    ],
    outcomesMy: [
      "ပထမလတွင် အရည်အသွေးရှိ lead ၃ ဆ",
      "EN/MY တွင် ၂၄/၇ တုံ့ပြန်မှု",
      "ပံ့ပိုးမှု ticket ၃၀% လျှော့",
    ],
    metrics: [
      { label: "Lead Quality", value: "3x" },
      { label: "Response Time", value: "<2s" },
      { label: "Tickets", value: "-30%" },
    ],
    date: "2025-01-20",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
