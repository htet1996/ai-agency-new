export type Lang = "en" | "my";

export type T = {
  nav: { services: string; portfolio: string; pricing: string; contact: string; book: string; cta: string; login: string; dashboard: string; admin: string };
  hero: { badge: string; title1: string; title2: string; desc: string; cta1: string; cta2: string; stats: { clients: string; projects: string; satisfaction: string } };
  services: { title: string; subtitle: string; items: { icon: string; title: string; desc: string; price: string }[]; viewAll: string };
  how: { title: string; subtitle: string; steps: { num: string; title: string; desc: string }[] };
  faq: { title: string; items: { q: string; a: string }[] };
  cta: { title: string; desc: string; btn: string };
  footer: { desc: string; services: string; company: string; links1: string[]; links2: { label: string; href: string }[]; copy: string; built: string };
  chat: { greeting: string };
};

const en: T = {
  nav: { services: "Services", portfolio: "Portfolio", pricing: "Pricing", contact: "Contact", book: "Book", cta: "Get a Quote", login: "Login", dashboard: "Dashboard", admin: "Admin" },
  hero: { badge: "AI-Powered Digital Agency", title1: "Build Smarter.", title2: "Ship Faster.", desc: "We deliver websites, automation workflows, and AI bots — powered by Claude AI. One human expert, unlimited AI speed.", cta1: "Get Started", cta2: "View Portfolio", stats: { clients: "Happy Clients", projects: "Projects Done", satisfaction: "Satisfaction" } },
  services: { title: "Our Services", subtitle: "Everything you need to grow your business online", items: [{ icon: "🌐", title: "Website Build", desc: "Modern, fast, mobile-first websites built with Next.js and AI.", price: "From $500" }, { icon: "⚡", title: "Automation", desc: "n8n workflows that save hours of manual work every week.", price: "From $300" }, { icon: "🤖", title: "AI Bot", desc: "Custom chatbots and AI assistants for your business.", price: "From $400" }], viewAll: "View All Services" },
  how: { title: "How It Works", subtitle: "From idea to launch in 3 simple steps", steps: [{ num: "1", title: "Tell Us Your Vision", desc: "Fill out our contact form or book a free call. We learn about your goals, budget, and timeline." }, { num: "2", title: "AI Builds It Fast", desc: "Our AI tools draft, design, and develop your project while our expert reviews every detail." }, { num: "3", title: "Launch & Support", desc: "We deploy your project and provide 30 days of free support to ensure everything runs perfectly." }] },
  faq: { title: "Frequently Asked Questions", items: [{ q: "How fast can you deliver?", a: "Most websites are delivered within 3 business days. Automation workflows take 2-5 days. AI bots are ready in 3-7 days depending on complexity." }, { q: "Do you work with Myanmar businesses?", a: "Yes! We support KBZ Pay, Wave Pay, AYA Pay, and all major Myanmar banks. Our site is fully bilingual (English & Myanmar)." }, { q: "What AI tools do you use?", a: "We use Claude AI for content and code generation, Supabase for databases, n8n for automation, and Next.js for blazing-fast websites." }, { q: "Is there ongoing support?", a: "Every project includes 30 days of free support. After that, we offer affordable monthly maintenance plans." }] },
  cta: { title: "Ready to Build Something Amazing?", desc: "Join 50+ businesses that trust us to deliver AI-powered digital solutions.", btn: "Start Your Project" },
  footer: { desc: "AI-powered digital agency delivering websites, automation, and bots for businesses worldwide.", services: "Services", company: "Company", links1: ["Website Build", "Automation", "AI Bot", "Pricing"], links2: [{ label: "Portfolio", href: "/portfolio" }, { label: "Case Studies", href: "/case-studies" }, { label: "Blog", href: "/blog" }, { label: "Contact", href: "/contact" }], copy: "© 2025 AI Agency. All rights reserved.", built: "Built with Claude AI" },
  chat: { greeting: "Hi! I'm the AI Agency assistant. Ask me about our services, pricing, or how to get started! 🤖" },
};

const my: T = {
  nav: { services: "ဝန်ဆောင်မှုများ", portfolio: "လက်ရာများ", pricing: "စျေးနှုန်း", contact: "ဆက်သွယ်ရန်", book: "ချိန်းဆိုရန်", cta: "စျေးနှုန်းမေးရန်", login: "ဝင်ရောက်ရန်", dashboard: "ဒက်ရှ်ဘုတ်", admin: "အက်မင်" },
  hero: { badge: "AI ပါဝင်သော ဒစ်ဂျစ်တယ် အေဂျင်စီ", title1: "ပိုမိုဉာဏ်ရည်ရှိစွာ တည်ဆောက်ပါ။", title2: "ပိုမိုမြန်ဆန်စွာ ထုတ်လုပ်ပါ။", desc: "ဝက်ဘ်ဆိုဒ်၊ အလိုအလျောက်လုပ်ငန်းစဉ်များနှင့် AI ဘော့များကို Claude AI ဖြင့် ပေးအပ်ပါသည်။", cta1: "စတင်ရန်", cta2: "လက်ရာများကြည့်ရန်", stats: { clients: "ကျေနပ်သော ဖောက်သည်များ", projects: "ပြီးစီးသော ပရောဂျက်များ", satisfaction: "ကျေနပ်မှု" } },
  services: { title: "ကျွန်ုပ်တို့၏ ဝန်ဆောင်မှုများ", subtitle: "သင့်လုပ်ငန်းကို အွန်လိုင်းတွင် ကြီးထွားစေရန် လိုအပ်သမျှ", items: [{ icon: "🌐", title: "ဝက်ဘ်ဆိုဒ် တည်ဆောက်ခြင်း", desc: "Next.js နှင့် AI ဖြင့် တည်ဆောက်ထားသော ခေတ်မီဝက်ဘ်ဆိုဒ်များ။", price: "$500 မှစ၍" }, { icon: "⚡", title: "အလိုအလျောက်လုပ်ငန်းစဉ်", desc: "အပတ်စဉ် နာရီများစွာ ချွေတာပေးသော n8n workflow များ။", price: "$300 မှစ၍" }, { icon: "🤖", title: "AI ဘော့", desc: "သင့်လုပ်ငန်းအတွက် စိတ်ကြိုက် chatbot နှင့် AI assistant များ။", price: "$400 မှစ၍" }], viewAll: "ဝန်ဆောင်မှုအားလုံးကြည့်ရန်" },
  how: { title: "လုပ်ဆောင်ပုံ", subtitle: "စိတ်ကူးမှ စတင်မှုအထိ ၃ ခြေလှမ်း", steps: [{ num: "1", title: "သင့်ရည်မှန်းချက်ပြောပါ", desc: "ဆက်သွယ်ရန်ပုံစံ ဖြည့်ပါ သို့မဟုတ် အခမဲ့ခေါ်ဆိုမှု ချိန်းဆိုပါ။" }, { num: "2", title: "AI ဖြင့် အမြန်တည်ဆောက်ပါ", desc: "ကျွန်ုပ်တို့၏ AI ကိရိယာများက ဖွံ့ဖြိုးပြီး ကျွမ်းကျင်သူက စစ်ဆေးပါသည်။" }, { num: "3", title: "စတင်ပြီး ပံ့ပိုးပါ", desc: "ပရောဂျက်ကို တင်ပြီး ၃၀ ရက် အခမဲ့ပံ့ပိုးမှု ပေးပါသည်။" }] },
  faq: { title: "မေးလေ့ရှိသော မေးခွန်းများ", items: [{ q: "ဘယ်လောက်မြန်မြန် ပေးနိုင်သလဲ?", a: "ဝက်ဘ်ဆိုဒ်အများစုကို ၃ ရက်အတွင်း ပေးပါသည်။ အလိုအလျောက်လုပ်ငန်းစဉ်များကို ၂-၅ ရက်။ AI ဘော့များကို ၃-၇ ရက်။" }, { q: "မြန်မာလုပ်ငန်းများနှင့် လုပ်ဆောင်ပါသလား?", a: "ဟုတ်ကဲ့! KBZ Pay၊ Wave Pay၊ AYA Pay နှင့် မြန်မာဘဏ်အားလုံးကို ပံ့ပိုးပါသည်။" }, { q: "ဘယ် AI ကိရိယာများ သုံးသလဲ?", a: "Claude AI၊ Supabase၊ n8n နှင့် Next.js ကို အသုံးပြုပါသည်။" }, { q: "ဆက်လက်ပံ့ပိုးမှု ရှိပါသလား?", a: "ပရောဂျက်တိုင်းတွင် ၃၀ ရက် အခမဲ့ပံ့ပိုးမှု ပါဝင်ပါသည်။" }] },
  cta: { title: "အံ့ဖွယ်တစ်ခု တည်ဆောက်ရန် အဆင်သင့်ဖြစ်ပြီလား?", desc: "AI ပါဝင်သော ဒစ်ဂျစ်တယ်ဖြေရှင်းချက်များကို ယုံကြည်သော လုပ်ငန်း ၅၀+ နှင့် ပူးပေါင်းပါ။", btn: "ပရောဂျက်စတင်ရန်" },
  footer: { desc: "ကမ္ဘာတစ်ဝှမ်းရှိ လုပ်ငန်းများအတွက် ဝက်ဘ်ဆိုဒ်၊ အလိုအလျောက်လုပ်ငန်းစဉ်နှင့် ဘော့များ ပေးအပ်သော AI အေဂျင်စီ။", services: "ဝန်ဆောင်မှုများ", company: "ကုမ္ပဏီ", links1: ["ဝက်ဘ်ဆိုဒ်", "အလိုအလျောက်", "AI ဘော့", "စျေးနှုန်း"], links2: [{ label: "လက်ရာများ", href: "/portfolio" }, { label: "ကိစ္စလေ့လာမှုများ", href: "/case-studies" }, { label: "ဘလော့", href: "/blog" }, { label: "ဆက်သွယ်ရန်", href: "/contact" }], copy: "© 2025 AI Agency. မူပိုင်ခွင့်အားလုံး ထိန်းသိမ်းထားသည်။", built: "Claude AI ဖြင့် တည်ဆောက်ထားသည်" },
  chat: { greeting: "မင်္ဂလာပါ! ကျွန်ုပ်သည် AI Agency assistant ဖြစ်ပါသည်။ ဝန်ဆောင်မှုများ၊ စျေးနှုန်းများ သို့မဟုတ် စတင်နည်းအကြောင်း မေးပါ! 🤖" },
};

export const translations: Record<Lang, T> = { en, my };

export function getT(lang: Lang): T {
  return translations[lang];
}
