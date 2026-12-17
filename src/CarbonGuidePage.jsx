import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, FileText, ShieldCheck, Calculator, ClipboardCheck } from "lucide-react";

const checkoutUrl = "https://nakopay.com/l/plink_kwgrd4osgs";
const shopUrl = "https://nakopay.com/shop/varia-studio";

export default function CarbonGuidePage() {
  const [fa, setFa] = useState(false);
  useEffect(() => {
    document.title = fa
      ? "راهنمای ارزیابی برنامه‌های کربن کشاورزی | Varia Studio"
      : "Carbon & Sustainability Program Eligibility Guide | Varia Studio";
    document.documentElement.lang = fa ? "fa" : "en";
    document.documentElement.dir = fa ? "rtl" : "ltr";
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute("content", fa
      ? "راهنمای ۱۶ صفحه‌ای برای ارزیابی واجدشرایط‌بودن مزرعه، محاسبه درآمد خالص و بررسی ریسک قراردادهای کربن کشاورزی."
      : "A practical 16-page field guide to assess carbon-program eligibility, calculate net payments per hectare and review contract risks.");
  }, [fa]);

  const t = fa ? {
    back: "بازگشت به واریا استودیو", kicker: "راهنمای کاربردی · ویرایش دسامبر ۲۰۲۶",
    title: "پیش از امضای قرارداد کربن، بفهمید واقعاً چقدر نصیبتان می‌شود.",
    intro: "راهنمایی کاربردی برای کشاورزان و مشاوران کشاورزی که می‌خواهند برنامه‌های کربن و پایداری را با دید باز ارزیابی کنند؛ از احراز شرایط تا محاسبه درآمد خالص و شناسایی بندهای پرریسک قرارداد.",
    price: "۲۷ دلار آمریکا · پرداخت یک‌باره", cta: "پرداخت با رمزارز و خرید راهنما",
    includes: "در این راهنما چه چیزی دریافت می‌کنید؟",
    items: ["ارزیابی واجدشرایط‌بودن در ۷ مرحله","روش محاسبه پرداخت خالص به‌ازای هر هکتار، پس از کسر سهم‌ها، ذخیره ریسک و هزینه‌ها","۱۰ بند مهم قرارداد و نشانه‌های هشدار","۸ پرونده موردی با منابع قابل پیگیری","کاربرگ ۶ بخشی برای مقایسه برنامه‌ها","چک‌لیست ۲۹ موردی پیش از تصمیم‌گیری"],
    audience: "مناسب چه کسانی است؟", audienceText: "کشاورزان، مدیران مزرعه، مشاوران کشاورزی، کارشناسان تعاونی‌ها و تیم‌های AgTech که در حال بررسی پیشنهادهای برنامه‌های کربن یا پایداری هستند.",
    note: "این راهنما ابزار آموزشی و تصمیم‌یار است؛ تضمین‌کننده پذیرش در برنامه، درآمد مشخص، صدور اعتبار کربن یا مشاوره حقوقی نیست. شرایط و نرخ‌های برنامه‌ها ممکن است تغییر کنند و باید پیش از امضا مستقیماً بررسی شوند.",
    contents: "از واجدشرایط‌بودن تا تصمیم نهایی", steps: ["شناخت انواع برنامه‌های کربن و پایداری","بررسی شرایط پایه مزرعه و سوابق مدیریتی","محاسبه درآمد خالص واقعی","مقایسه پیشنهادها و تعهدات","بررسی بندهای قرارداد و ریسک‌ها","امتیازدهی و تصمیم‌گیری مستند"],
    checkout: "خرید و دریافت راهنما", shop: "مشاهده فروشگاه Varia Studio", pending: "پس از تأیید پرداخت، فایل PDF از طریق صفحه خرید و ایمیل رسید در دسترس شما قرار می‌گیرد."
  } : {
    back: "Back to Varia Studio", kicker: "FIELD GUIDE · DECEMBER 2026 EDITION",
    title: "Before you sign a carbon contract, find out what it will really pay you.",
    intro: "A practical guide for farmers and farm advisors who want to evaluate carbon and sustainability programmes with clear eyes — from eligibility to net income and contract risk.",
    price: "$27 USD · one-time purchase", cta: "Buy the guide with crypto",
    includes: "What’s inside the guide",
    items: ["A 7-step carbon-program eligibility assessment","A practical method to calculate net payment per hectare after buffers, revenue shares and costs","10 contract clauses and red flags to review","8 sourced real-world case files","A 6-part worksheet to compare programmes","A 29-point pre-signing checklist"],
    audience: "Who is it for?", audienceText: "Farmers, farm managers, agricultural advisors, cooperative staff and AgTech teams assessing carbon or sustainability programme offers.",
    note: "This guide is an educational decision-support resource. It does not guarantee programme acceptance, a specific income, carbon-credit issuance or legal advice. Programme terms and rates can change; verify current details directly before signing.",
    contents: "From eligibility to an informed decision", steps: ["Understand carbon and sustainability programme types","Check farm baseline and management records","Calculate realistic net income","Compare offers and obligations","Review contract clauses and risks","Score options and document your decision"],
    checkout: "Buy the guide", shop: "Explore the Varia Studio shop", pending: "After payment is confirmed, your PDF is available on the purchase page and in your receipt email."
  };

  return <main className="cg-page">
    <style>{`
      .cg-page{min-height:100vh;background:#09090b;color:#fafafa;font-family:inherit;padding:26px clamp(20px,6vw,88px) 72px}
      .cg-top{max-width:1180px;margin:auto;display:flex;justify-content:space-between;align-items:center}
      .cg-back,.cg-lang{color:#d4a24c;text-decoration:none;background:none;border:0;font:inherit;cursor:pointer}
      .cg-wrap{max-width:1180px;margin:70px auto 0;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(280px,.75fr);gap:clamp(36px,7vw,100px);align-items:start}
      .cg-kicker{color:#d4a24c;font-size:11px;letter-spacing:.18em;font-weight:700}
      .cg-copy h1{font-size:clamp(38px,5.4vw,68px);line-height:1.07;letter-spacing:-.045em;margin:24px 0}
      .cg-intro{font-size:17px;line-height:1.85;color:#b8b8c0;max-width:680px}
      .cg-price{margin:28px 0 12px;color:#d4a24c;font-size:18px;font-weight:700}
      .cg-notice{border:1px solid #38332a;background:#171511;color:#c9b894;padding:15px 17px;border-radius:12px;line-height:1.7;font-size:13px;margin-top:12px}.cg-buy{display:inline-flex;align-items:center;gap:10px;background:#d4a24c;color:#09090b;text-decoration:none;padding:15px 20px;border-radius:10px;font-weight:800;margin-top:16px}.cg-shop{display:block;width:max-content;color:#d4a24c;text-decoration:none;font-size:13px;margin-top:14px}.cg-shop:hover{text-decoration:underline}
      .cg-cover{border:1px solid #39393e;border-radius:18px;padding:24px;background:linear-gradient(145deg,#20221e,#101113 70%);min-height:420px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 25px 80px #0008}
      .cg-cover-brand{font-size:12px;letter-spacing:.2em;color:#d4a24c;font-weight:800}
      .cg-cover-mark{font-size:72px;line-height:1;color:#d4a24c;font-weight:800;opacity:.9}
      .cg-cover h2{font-size:clamp(27px,3vw,39px);line-height:1.08;max-width:330px;margin:18px 0}
      .cg-cover p{color:#b4b5ac;line-height:1.6;font-size:13px}
      .cg-cover-foot{border-top:1px solid #4b4a3e;padding-top:14px;color:#d4a24c;font-size:10px;letter-spacing:.12em}
      .cg-section{max-width:1180px;margin:92px auto 0}
      .cg-section h2{font-size:clamp(26px,3.2vw,40px);margin:0 0 26px;letter-spacing:-.03em}
      .cg-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
      .cg-item{display:flex;gap:13px;padding:19px;border:1px solid #29292e;border-radius:12px;color:#d7d7dc;line-height:1.65}
      .cg-item svg{flex:none;color:#d4a24c;margin-top:3px}
      .cg-audience{max-width:760px;color:#b8b8c0;line-height:1.9}
      .cg-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
      .cg-step{padding:18px;border-top:1px solid #d4a24c;background:#111114;color:#c5c5cc;line-height:1.65}
      .cg-step b{display:block;color:#d4a24c;font-size:12px;margin-bottom:12px}
      .cg-footer{max-width:1180px;margin:64px auto 0;padding-top:22px;border-top:1px solid #29292e;color:#888891;font-size:12px;line-height:1.8}
      @media(max-width:760px){.cg-wrap{grid-template-columns:1fr;margin-top:48px}.cg-cover{min-height:350px}.cg-grid{grid-template-columns:1fr}.cg-steps{grid-template-columns:1fr 1fr}.cg-section{margin-top:64px}}
      @media(max-width:440px){.cg-steps{grid-template-columns:1fr}}
    `}</style>
    <div className="cg-top"><a className="cg-back" href="/">{fa ? "← " : "← "}{t.back}</a><button className="cg-lang" onClick={()=>setFa(!fa)}>{fa ? "EN" : "فا"}</button></div>
    <div className="cg-wrap">
      <section className="cg-copy">
        <div className="cg-kicker">{t.kicker}</div>
        <h1>{t.title}</h1>
        <p className="cg-intro">{t.intro}</p>
        <div className="cg-price">{t.price}</div>
        <a className="cg-buy" href={checkoutUrl} target="_blank" rel="noopener noreferrer">{t.cta} <ArrowUpRight size={17}/></a><a className="cg-shop" href={shopUrl} target="_blank" rel="noopener noreferrer">{t.shop} <ArrowUpRight size={14}/></a><div className="cg-notice"><ShieldCheck size={16} style={{display:"inline",verticalAlign:"middle",marginInlineEnd:8}}/>{t.pending}</div>
      </section>
      <aside className="cg-cover" aria-label="Guide cover preview">
        <div className="cg-cover-brand">VARIA STUDIO</div>
        <div><div className="cg-cover-mark">V.</div><h2>The Carbon &amp; Sustainability Program Eligibility Guide</h2><p>Find out which programmes you qualify for, what they really pay, and whether to sign.</p></div>
        <div className="cg-cover-foot">7 STEPS · 6-PART WORKSHEET · CHECKLIST · 8 SOURCED CASE FILES</div>
      </aside>
    </div>
    <section className="cg-section">
      <h2>{t.includes}</h2><div className="cg-grid">{t.items.map((item,i)=><div className="cg-item" key={i}><Check size={18}/><span>{item}</span></div>)}</div>
    </section>
    <section className="cg-section">
      <h2>{t.contents}</h2><div className="cg-steps">{t.steps.map((item,i)=><div className="cg-step" key={i}><b>0{i+1} / FIELD GUIDE</b>{item}</div>)}</div>
    </section>
    <section className="cg-section">
      <h2>{t.audience}</h2><p className="cg-audience">{t.audienceText}</p>
      <p className="cg-footer">{t.note}</p>
    </section>
    <footer className="cg-footer">© {new Date().getFullYear()} VARIA STUDIO · SOIL · GEOSPATIAL INTELLIGENCE · APPLIED AI</footer>
  </main>;
}
