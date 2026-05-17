export interface BlogPost {
  slug: string;
  title: string;
  titleMy: string;
  excerpt: string;
  excerptMy: string;
  date: string;
  readTime: string;
  category: string;
  content: string;
  contentMy: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ai-website-development-2025",
    title: "How AI Is Transforming Website Development in 2025",
    titleMy: "AI သည် ၂၀၂၅ တွင် ဝက်ဘ်ဆိုဒ် ဖွံ့ဖြိုးမှုကို မည်သို့ ပြောင်းလဲနေသလဲ",
    excerpt: "Discover how Claude AI and Next.js are cutting delivery times from weeks to days.",
    excerptMy: "Claude AI နှင့် Next.js သည် ပေးအပ်ချိန်ကို အပတ်များမှ ရက်များသို့ လျှော့ချနေပုံကို ရှာဖွေပါ။",
    date: "2025-04-12",
    readTime: "5 min",
    category: "AI",
    content: `## The AI-First Agency Model\n\nTraditional agencies spend weeks on wireframes, copy, and code. AI-powered agencies use Claude to draft content, generate components, and automate QA — while humans focus on strategy and polish.\n\n### Key Benefits\n\n- **3-day delivery** for standard business sites\n- **Bilingual content** generated in one pass\n- **Lower costs** passed to clients\n\n### Tech Stack\n\nWe combine Next.js 14, Supabase, and n8n automation to deliver production-ready sites that score 95+ on Lighthouse.\n\nReady to build? [Contact us](/contact) for a free quote.`,
    contentMy: `## AI-ဦးစားပေး အေဂျင်စီ မော်ဒယ်\n\nရိုးရာအေဂျင်စီများသည် အပတ်များစွာ ကြာမြင့်ပါသည်။ AI အေဂျင်စီများသည် Claude ကို အသုံးပြုပါသည်။\n\n### အဓိက အကျိုးကျေးဇူးများ\n\n- စtandard လုပ်ငန်းဆိုဒ်များအတွက် **၃ ရက် ပေးအပ်မှု**\n- တစ်ကြိမ်တည်းဖြင့် **နှစ်ဘာသာ အကြောင်းအရာ**\n- **ကုန်ကျစရိတ် လျှော့ချှု**\n\n[ဆက်သွယ်ရန်](/contact)`,
  },
  {
    slug: "n8n-automation-guide",
    title: "n8n Automation: A Beginner's Guide for Myanmar Businesses",
    titleMy: "n8n အလိုအလျောက်လုပ်ငန်းစဉ် — မြန်မာလုပ်ငန်းများအတွက် လမ်းညွှန်",
    excerpt: "Automate invoices, Telegram alerts, and CRM updates without writing code.",
    excerptMy: "ကုဒ်မရေးဘဲ ငွေတောင်းခံလွှာ၊ Telegram အကြောင်းကြားချက်များကို အလိုအလျောက်လုပ်ပါ။",
    date: "2025-03-28",
    readTime: "7 min",
    category: "Automation",
    content: `## Why n8n?\n\nn8n is open-source, self-hostable, and connects 400+ apps. For Myanmar businesses, it bridges KBZ Pay notifications, Google Sheets, and Telegram — all without expensive SaaS fees.\n\n### Common Workflows\n\n1. New lead → Telegram alert + Google Sheet row\n2. Payment received → auto-send invoice PDF\n3. Daily sales report → email digest\n\nWe deploy n8n on your VPS or our managed cloud. [Book a call](/book) to discuss your workflow.`,
    contentMy: `## n8n ဘာကြောင့်?\n\nn8n သည် open-source ဖြစ်ပြီး app ၄၀၀+ နှင့် ချိတ်ဆက်နိုင်ပါသည်။\n\n### အသုံးများသော Workflow များ\n\n1. Lead အသစ် → Telegram + Google Sheet\n2. ငွေလက်ခံရရှိ → invoice PDF အလိုအလျောက်\n\n[ချိန်းဆိုရန်](/book)`,
  },
  {
    slug: "building-ai-chatbots",
    title: "Building AI Chatbots That Actually Convert",
    titleMy: "အမှန်တကယ် ရောင်းအားတက်စေသော AI Chatbot များ တည်ဆောက်ခြင်း",
    excerpt: "Learn the prompt engineering and UX patterns behind high-converting business bots.",
    excerptMy: "ရောင်းအားမြင့်သော လုပ်ငန်းဘော့များ၏ prompt engineering နှင့် UX ပုံစံများကို လေ့လာပါ။",
    date: "2025-02-15",
    readTime: "6 min",
    category: "AI Bot",
    content: `## Beyond Generic Chatbots\n\nMost bots fail because they answer everything poorly. Great bots are scoped: they know your services, pricing tiers, and booking flow.\n\n### Our Approach\n\n- **RAG** over your docs and FAQ\n- **Handoff** to human on complex queries\n- **Bilingual** EN/MY with one toggle\n\nWe build on Claude API with rate limiting and spam protection. See our [AI Bot service](/services).`,
    contentMy: `## ယေဘုယျ Chatbot များထက် ကျော်လွန်\n\nဘော့အများစု မအောင်မြင်ပါ — ကျွန်ုပ်တို့၏ ဘော့များသည် ဝန်ဆောင်မှုများ၊ စျေးနှုန်းများကို သိပါသည်။\n\n### ကျွန်ုပ်တို့၏ နည်းလမ်း\n\n- သင့်စာရွက်စာတမ်းများပေါ် **RAG**\n- ရှုပ်ထွေးသော မေးခွန်းများတွင် **လူသားသို့ လွှဲပြောင်း**\n\n[AI Bot ဝန်ဆောင်မှု](/services) ကြည့်ရန်`,
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
