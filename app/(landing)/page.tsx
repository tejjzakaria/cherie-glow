"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { packOffer } from "@/data/products";
import { fbqTrack, newOrderId } from "@/lib/pixel";

const WA_NUMBER = "212764724608";
const PACK_PRICE = packOffer.price; // 279
const ORIGINAL_PRICE = packOffer.originalPrice; // 499, shown struck through

/* ────────────────────────── helpers ────────────────────────── */


/** Scrolls to whichever order form is closest to where the visitor is. */
function scrollToOrder() {
  fbqTrack("AddToCart", { content_name: "Pack Complet", content_type: "product", currency: "MAD", value: PACK_PRICE });
  const forms = Array.from(document.querySelectorAll<HTMLElement>("[data-order-form]"));
  if (!forms.length) return;
  const nearest = forms.reduce((best, el) =>
    Math.abs(el.getBoundingClientRect().top) < Math.abs(best.getBoundingClientRect().top) ? el : best,
  );
  nearest.scrollIntoView({ behavior: "smooth", block: "center" });
}

const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const WA_ORDER_TEXT = `السلام، بغيت نطلب الباقة الكاملة ديال Chérie Glow (${PACK_PRICE} درهم)`;
const WA_QUESTION_TEXT = "السلام، عندي سؤال على الباقة الكاملة ديال Chérie Glow";

/* ────────────────────────── data ────────────────────────── */

const flavors = [
  {
    id: "strawberry",
    nameAr: "فراولة",
    nameEn: "Strawberry",
    line: "حلوة ومنعشة",
    image: "/pack/cut-strawberry.webp",
    bg: "linear-gradient(160deg, #ffe1e6 0%, #ffc4cf 100%)",
    accent: "#c81e45",
  },
  {
    id: "mango",
    nameAr: "مانجو",
    nameEn: "Mango",
    line: "دافية واستوائية",
    image: "/pack/cut-mango.webp",
    bg: "linear-gradient(160deg, #ffefd6 0%, #ffd29a 100%)",
    accent: "#c45f05",
  },
  {
    id: "chocolate",
    nameAr: "شوكولا",
    nameEn: "Chocolat",
    line: "غنية وعميقة",
    image: "/pack/cut-chocolate.webp",
    bg: "linear-gradient(160deg, #f3e4d8 0%, #dcbfa6 100%)",
    accent: "#6b3a22",
  },
  {
    id: "vanilla",
    nameAr: "فانيلا",
    nameEn: "Vanilla",
    line: "ناعمة وكريمية",
    image: "/pack/cut-vanilla.webp",
    bg: "linear-gradient(160deg, #fbf3e2 0%, #efdcb8 100%)",
    accent: "#94692c",
  },
];

const heroSlides = [
  { src: "/pack/hero-woman.webp", alt: "امرأة فرحانة كتحمل الباقة الكاملة ديال Chérie Glow", pos: "50% 62%" },
  { src: "/pack/pack-studio.webp", alt: "الباقة الكاملة — 4 نكهات Chérie Glow", pos: "50% 50%" },
  { src: "/pack/pack-hands-table.webp", alt: "القنينات الأربع فاليدين", pos: "50% 55%" },
  { src: "/pack/pack-pedestal.webp", alt: "كل نكهة مع المكوّن ديالها", pos: "50% 60%" },
  { src: "/pack/howto-dropper.webp", alt: "قطرات من زيت الفراولة", pos: "50% 50%" },
  { src: "/pack/pack-dinner.webp", alt: "Chérie Glow فعشاء رومانسي", pos: "50% 60%" },
];

const faqs = [
  {
    q: "واش المنتجات طبيعية وقابلة للتذوق؟",
    a: "نعم. كل نكهة مصنوعة من مكوّنات طبيعية 100% — فواكه حقيقية، كاكاو وفانيلا — بلا عطور اصطناعية. آمنة على البشرة وقابلة للتذوق.",
  },
  {
    q: "كيفاش كنستعملها؟",
    a: "شي قطرات قليلة على العنق، المعصم أو أي نقطة دفء فالجسم، وخلّي الريحة والمذاق يديرو خدمتهم. مصمّمة باش تكون لحظة مشتركة بين الزوجين.",
  },
  {
    q: "واش التغليف سري؟",
    a: "نعم 100%. الطلب كيوصلك فكرتونة عادية بلا حتى شي علامة كتبيّن شنو فيها.",
  },
  {
    q: "كيفاش كنخلّص؟",
    a: "الدفع عند الاستلام فقط. ما كتخلصي حتى يوصلك الطلب لباب الدار. فريقنا كيتاصل بيك باش يأكد الطلب قبل الإرسال.",
  },
  {
    q: "شحال كياخد التوصيل؟",
    a: "التوصيل مجاني لجميع مدن المغرب، وكياخد بين 24 و48 ساعة.",
  },
  {
    q: "واش نقدر نستعملها كل نهار؟",
    a: "أكيد. المكوّنات الطبيعية كترطّب البشرة وكتعطيها نعومة، ومناسبة للاستعمال اليومي.",
  },
];

/* ────────────────────────── icons ────────────────────────── */

type IconProps = { className?: string };

const Icon = {
  leaf: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  ),
  heart: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
  lock: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="4" y="11" width="16" height="10" rx="2.5" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  ),
  cash: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="6" width="20" height="12" rx="2.5" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  ),
  truck: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  ),
  phone: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  ),
  user: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  ),
  pin: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  check: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  sparkle: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2c.4 4.6 2.4 7.6 8 8-5.6.4-7.6 3.4-8 8-.4-4.6-2.4-7.6-8-8 5.6-.4 7.6-3.4 8-8Z" />
    </svg>
  ),
  cart: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  ),
  whatsapp: ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.59-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35Z" />
      <path d="M12 0C5.37 0 0 5.37 0 12c0 2.13.55 4.13 1.52 5.87L0 24l6.34-1.5A11.94 11.94 0 0 0 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0Zm0 22c-1.84 0-3.6-.5-5.11-1.36l-.36-.22-3.76.9.92-3.66-.23-.38A9.95 9.95 0 0 1 2 12C2 6.49 6.49 2 12 2s10 4.49 10 10-4.49 10-10 10Z" />
    </svg>
  ),
};

/* ────────────────────────── small pieces ────────────────────────── */

function Eyebrow({ children, tone = "pink" }: { children: React.ReactNode; tone?: "pink" | "teal" | "light" }) {
  const styles = {
    pink: { background: "rgba(235,100,156,0.12)", color: "var(--pk-pink-deep)" },
    teal: { background: "rgba(82,185,164,0.15)", color: "var(--pk-teal-deep)" },
    light: { background: "rgba(42,20,32,0.45)", color: "#fff", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" },
  }[tone];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold" style={styles}>
      <Icon.sparkle className="w-3 h-3" />
      {children}
    </span>
  );
}

function SectionTitle({ eyebrow, title, sub, tone }: { eyebrow: string; title: React.ReactNode; sub?: string; tone?: "pink" | "teal" }) {
  return (
    <div className="px-5 text-center pk-reveal">
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="pk-display mt-3 text-[30px] leading-[1.15] font-extrabold">{title}</h2>
      {sub && <p className="mt-3 text-[15px] leading-7" style={{ color: "var(--pk-ink-soft)" }}>{sub}</p>}
    </div>
  );
}

function PriceTag({ light = false, size = "lg" }: { light?: boolean; size?: "lg" | "md" }) {
  return (
    <div className="flex items-baseline justify-center gap-3">
      <span
        className={`pk-display leading-none font-extrabold ${size === "lg" ? "text-[44px]" : "text-[34px]"}`}
        style={{ color: light ? "#fff" : "var(--pk-ink)" }}
      >
        {PACK_PRICE}
        <span className={`${size === "lg" ? "text-[20px]" : "text-[17px]"} font-bold mr-1`}>درهم</span>
      </span>
      <span className="text-[17px] font-medium line-through" style={{ color: light ? "rgba(255,255,255,0.65)" : "#9b8790" }}>
        {ORIGINAL_PRICE} درهم
      </span>
    </div>
  );
}

function WhatsAppButton({ text, label = "طلبي فالواتساب", className = "" }: { text: string; label?: string; className?: string }) {
  return (
    <a
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => fbqTrack("Contact", { content_name: "Pack Complet" })}
      className={`inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-4 text-[15px] font-bold text-white ${className}`}
      style={{ background: "#1fa855", boxShadow: "0 10px 22px -12px rgba(31,168,85,0.8)" }}
    >
      <Icon.whatsapp className="w-5 h-5" />
      {label}
    </a>
  );
}

/* ────────────────────────── order form (used twice) ────────────────────────── */

function OrderForm({ idPrefix, heading }: { idPrefix: string; heading?: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "دخلي الاسم ديالك";
    const digits = phone.replace(/\D/g, "");
    if (!/^(0[5-7]\d{8}|212[5-7]\d{8})$/.test(digits)) e.phone = "دخلي رقم هاتف مغربي صحيح من 10 أرقام";
    if (city.trim().length < 2) e.city = "دخلي المدينة والعنوان";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (submitting) return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`${idPrefix}-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setSubmitting(true);
    const flavorsLabel = packOffer.includes.join(", ");
    const orderId = newOrderId();
    fbqTrack("InitiateCheckout", { value: PACK_PRICE, currency: "MAD", num_items: packOffer.includes.length }, `${orderId}-checkout`);
    setSubmitError("");
    let saved = false;
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ offer: "pack", flavors: flavorsLabel, name: name.trim(), phone: phone.trim(), city: city.trim(), total: PACK_PRICE }),
      });
      saved = res.ok;
      if (!saved) console.error("[order] API responded", res.status, await res.text());
    } catch (err) {
      console.error("[order] fetch error:", err);
    }
    if (!saved) {
      // Order didn't reach the sheet: keep the customer here so it isn't lost.
      setSubmitError("ما قدرناش نسجلو الطلب ديالك دابا. عاودي المحاولة، ولا صيفطي لينا الطلب فالواتساب.");
      setSubmitting(false);
      return;
    }
    const qs = new URLSearchParams({ name: name.trim(), flavors: flavorsLabel, total: String(PACK_PRICE), oid: orderId });
    router.push(`/thank-you?${qs.toString()}`);
  };

  const field = (
    id: "name" | "phone" | "city",
    label: string,
    icon: React.ReactNode,
    props: React.InputHTMLAttributes<HTMLInputElement>,
    value: string,
    set: (v: string) => void,
  ) => {
    const fid = `${idPrefix}-${id}`;
    return (
      <div>
        <label htmlFor={fid} className="mb-1.5 block text-[14px] font-semibold">{label}</label>
        <div className="pk-field" data-error={!!errors[id]}>
          <span style={{ color: errors[id] ? "#e5484d" : "#b49ba6" }}>{icon}</span>
          <input
            id={fid}
            value={value}
            onChange={(e) => { set(e.target.value); if (errors[id]) setErrors((p) => ({ ...p, [id]: "" })); }}
            aria-invalid={!!errors[id]}
            aria-describedby={errors[id] ? `${fid}-err` : undefined}
            {...props}
          />
        </div>
        {errors[id] && <p id={`${fid}-err`} className="mt-1.5 text-[13px] font-medium" style={{ color: "#d93036" }}>{errors[id]}</p>}
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate data-order-form className="space-y-4 scroll-mt-24">
      {heading && <p className="text-center text-[15px] font-bold">{heading}</p>}
      {field("name", "الاسم الكامل", <Icon.user className="w-5 h-5" />, { type: "text", autoComplete: "name", placeholder: "مثلاً: سلمى", enterKeyHint: "next" }, name, setName)}
      {field("phone", "رقم الهاتف", <Icon.phone className="w-5 h-5" />, { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "06 XX XX XX XX", dir: "ltr", style: { textAlign: "right" }, enterKeyHint: "next" }, phone, setPhone)}
      {field("city", "المدينة والعنوان", <Icon.pin className="w-5 h-5" />, { type: "text", autoComplete: "address-level2", placeholder: "مثلاً: الدار البيضاء، المعاريف", enterKeyHint: "done" }, city, setCity)}

      <div className="mt-1 space-y-2.5">
        {submitError && (
          <p role="alert" className="rounded-2xl px-4 py-3 text-[14px] font-semibold leading-6" style={{ background: "#fdecec", color: "#c4262c", border: "1px solid #f5c2c4" }}>
            {submitError}
          </p>
        )}
        <button type="submit" disabled={submitting} className="pk-btn disabled:opacity-70">
          {submitting ? "كنرسلو الطلب…" : <>أكّدي الطلب — {PACK_PRICE} درهم</>}
        </button>
        <WhatsAppButton text={WA_ORDER_TEXT} className="w-full !min-h-[56px] !text-[16px]" />
      </div>
      <div className="flex items-center justify-center gap-4 text-[12.5px]" style={{ color: "var(--pk-ink-soft)" }}>
        <span className="flex items-center gap-1"><Icon.cash className="w-4 h-4" /> الدفع عند الاستلام</span>
        <span className="flex items-center gap-1"><Icon.truck className="w-4 h-4" /> توصيل مجاني</span>
        <span className="flex items-center gap-1"><Icon.lock className="w-4 h-4" /> تغليف سري</span>
      </div>
    </form>
  );
}

/* ────────────────────────── CTA card between sections ────────────────────────── */

const ctaTones = {
  pink: { bg: "linear-gradient(135deg, #ffe3ec 0%, #fcd0de 100%)", border: "rgba(209,51,109,0.18)" },
  cream: { bg: "#ffffff", border: "var(--pk-line)" },
  teal: { bg: "linear-gradient(135deg, #e3f5f0 0%, #cdebe3 100%)", border: "rgba(47,88,81,0.18)" },
  dark: { bg: "var(--pk-ink)", border: "transparent" },
};

function CtaCard({ title, sub, tone = "pink" }: { title: string; sub?: string; tone?: keyof typeof ctaTones }) {
  const t = ctaTones[tone];
  const dark = tone === "dark";
  return (
    <aside className="px-4 py-6">
      <div className="rounded-[26px] p-5 pk-reveal" style={{ background: t.bg, border: `1px solid ${t.border}` }}>
        <div className="flex items-center gap-3">
          <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-2xl bg-white" aria-hidden>
            <Image src="/pack/pack-studio.webp" alt="" fill sizes="72px" className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className={`pk-display text-[20px] font-extrabold leading-tight ${dark ? "text-white" : ""}`}>{title}</p>
            {sub && <p className="mt-0.5 text-[13px] leading-5" style={{ color: dark ? "rgba(255,255,255,0.7)" : "var(--pk-ink-soft)" }}>{sub}</p>}
          </div>
        </div>
        <div className="mt-4">
          <PriceTag size="md" light={dark} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button type="button" onClick={scrollToOrder} className="pk-btn !min-h-[52px] !px-3 !text-[15px]">
            <Icon.cart className="w-5 h-5" />
            اطلبي دابا
          </button>
          <WhatsAppButton text={WA_ORDER_TEXT} label="واتساب" />
        </div>
      </div>
    </aside>
  );
}

/* ────────────────────────── sections ────────────────────────── */

function AnnouncementBar() {
  return (
    <div className="flex items-center justify-center gap-2 px-3 py-2.5 text-[12.5px] font-medium text-white" style={{ background: "var(--pk-ink)" }}>
      <Icon.truck className="w-4 h-4 shrink-0" />
      <span>توصيل مجاني · الدفع عند الاستلام · تغليف سري</span>
    </div>
  );
}

function Header() {
  return (
    <header className="flex items-center justify-between px-5 py-3">
      <Image src="/cherie-glow-logo.png" alt="Chérie Glow" width={1272} height={715} loading="eager" sizes="80px" className="h-11 w-auto" />
      <a
        href={waLink(WA_QUESTION_TEXT)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => fbqTrack("Contact", { content_name: "Pack Complet" })}
        className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold"
        style={{ background: "rgba(82,185,164,0.15)", color: "var(--pk-teal-deep)" }}
      >
        <Icon.whatsapp className="w-4 h-4" />
        سوّلينا
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="px-3 pb-6">
      <div className="px-2 pt-1 pb-4 text-center">
        <Eyebrow>الباقة الكاملة · 4 نكهات</Eyebrow>
        <h1 className="pk-display mt-2.5 text-[34px] leading-[1.12] font-extrabold">
          أربع نكهات…
          <br />
          ولحظات <span style={{ color: "var(--pk-pink-deep)" }}>ما كتتنساش</span>
        </h1>
        <p className="mt-2 text-[15px] leading-7" style={{ color: "var(--pk-ink-soft)" }}>
          زيوت جسم طبيعية 100% وقابلة للتذوق — فراولة، مانجو، شوكولا وفانيلا فباقة وحدة.
        </p>
      </div>

      <HeroCarousel />

      <div id="order-top" className="mt-4 rounded-[28px] bg-white p-5 shadow-[0_24px_50px_-30px_rgba(42,20,32,0.35)]" style={{ border: "1px solid var(--pk-line)" }}>
        <PriceTag />
        <p className="mt-2 text-center text-[13px]" style={{ color: "var(--pk-ink-soft)" }}>
          4 قنينات · توصيل مجاني خلال 24–48 ساعة
        </p>
        <div className="my-4 h-px" style={{ background: "var(--pk-line)" }} />
        <OrderForm idPrefix="top" heading="عمّري المعلومات وغادي نتاصلو بيك باش نأكدو الطلب" />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { icon: <Icon.leaf className="w-5 h-5" />, t: "طبيعي 100%" },
          { icon: <Icon.heart className="w-5 h-5" />, t: "قابل للتذوق" },
          { icon: <Icon.lock className="w-5 h-5" />, t: "تغليف سري" },
        ].map((b) => (
          <div key={b.t} className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/70 py-3 text-[13px] font-semibold" style={{ border: "1px solid var(--pk-line)" }}>
            <span style={{ color: "var(--pk-pink-deep)" }}>{b.icon}</span>
            {b.t}
          </div>
        ))}
      </div>
    </section>
  );
}

function HeroCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { root: track, threshold: 0.6 },
    );
    Array.from(track.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const goTo = (i: number) => {
    const slide = trackRef.current?.children[i] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-[32px] bg-white" style={{ aspectRatio: "1 / 1.02" }}>
        <div ref={trackRef} className="pk-hero-track h-full" aria-label="صور الباقة — سحبي باش تشوفي الصور">
          {heroSlides.map((s, i) => (
            <div key={s.src} data-index={i} className="relative h-full">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                preload={i === 0}
                loading={i === 0 ? undefined : "lazy"}
                sizes="(max-width: 520px) 100vw, 520px"
                className="object-cover"
                style={{ objectPosition: s.pos }}
              />
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-semibold text-white" style={{ background: "rgba(42,20,32,0.55)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}>
          <Icon.truck className="w-4 h-4" />
          توصيل مجاني لجميع المدن
        </div>
        <div className="pointer-events-none absolute top-3 left-3 rounded-full px-2.5 py-1 text-[12px] font-bold text-white" style={{ background: "rgba(42,20,32,0.55)" }} dir="ltr">
          {active + 1}/{heroSlides.length}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5" aria-hidden>
          {heroSlides.map((s, i) => (
            <span
              key={s.src}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{ width: i === active ? 20 : 6, background: i === active ? "#fff" : "rgba(255,255,255,0.55)", boxShadow: "0 1px 3px rgba(0,0,0,0.25)" }}
            />
          ))}
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-6 gap-1.5">
        {heroSlides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`الصورة ${i + 1}`}
            aria-current={i === active}
            className="relative aspect-square overflow-hidden rounded-xl transition-all"
            style={{ outline: i === active ? "2.5px solid var(--pk-pink-deep)" : "1px solid var(--pk-line)", outlineOffset: i === active ? 1 : 0, opacity: i === active ? 1 : 0.75 }}
          >
            <Image src={s.src} alt="" fill sizes="60px" className="object-cover" style={{ objectPosition: s.pos }} />
          </button>
        ))}
      </div>
    </div>
  );
}

function LoveSection() {
  return (
    <section className="py-12" style={{ background: "var(--pk-blush)" }}>
      <SectionTitle
        eyebrow="الحب كيبدا من الاهتمام"
        title={<>التفاصيل الصغيرة<br />هي اللي كتقرّب</>}
        sub="كلمة زوينة، لمسة حنينة، ريحة كتبقى فالبال… هادو هما اللي كيحيّيو العلاقة. Chérie Glow تصمّمات باش تحوّل اللحظات العادية للحظات خاصة بيناتكم."
      />
      <div className="mt-8 grid grid-cols-2 gap-2.5 px-4">
        <div className="col-span-2 overflow-hidden rounded-[24px] pk-reveal" style={{ aspectRatio: "4 / 3.4" }}>
          <Image src="/pack/life-hug.webp" alt="زوجين فرحانين فالدار" width={1122} height={1402} sizes="100vw" className="h-full w-full object-cover" style={{ objectPosition: "50% 30%" }} />
        </div>
        <div className="overflow-hidden rounded-[20px] pk-reveal" style={{ aspectRatio: "4 / 5" }}>
          <Image src="/pack/life-cooking.webp" alt="زوجين كيطيبو مع بعض" width={1122} height={1402} sizes="50vw" className="h-full w-full object-cover" />
        </div>
        <div className="overflow-hidden rounded-[20px] pk-reveal" style={{ aspectRatio: "4 / 5" }}>
          <Image src="/pack/life-balcony.webp" alt="زوجين كيشربو أتاي فالبالكون" width={1122} height={1402} sizes="50vw" className="h-full w-full object-cover" />
        </div>
      </div>
      <ul className="mt-8 space-y-3 px-5">
        {[
          { t: "لحظة خاصة بيناتكم", d: "بعيدة على الروتين وضغط النهار." },
          { t: "ريحة كتبقى فالذاكرة", d: "كتخلّيه يتفكّرك حتى من بعد ما تمشي." },
          { t: "كل مرة تجربة جديدة", d: "4 نكهات — كل وحدة بمزاج مختلف." },
        ].map((p) => (
          <li key={p.t} className="flex items-start gap-3 rounded-2xl bg-white p-4 pk-reveal" style={{ border: "1px solid var(--pk-line)" }}>
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white" style={{ background: "var(--pk-pink)" }}>
              <Icon.heart className="w-4 h-4" />
            </span>
            <div>
              <p className="font-bold text-[16px]">{p.t}</p>
              <p className="text-[14px] leading-6" style={{ color: "var(--pk-ink-soft)" }}>{p.d}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FlavorsSection() {
  return (
    <section className="pt-6 pb-2">
      <SectionTitle eyebrow="شنو كاين فالباقة" title={<>4 نكهات، 4 حكايات</>} sub="كل نكهة بمزاج مختلف — وكلهم طبيعيين وقابلين للتذوق." />
      <div className="mt-7 grid grid-cols-2 gap-2.5 px-4">
        {flavors.map((f) => (
          <article key={f.id} className="overflow-hidden rounded-[24px] p-3 pb-4 text-center pk-reveal" style={{ background: f.bg }}>
            <div className="relative mx-auto h-[190px] w-full">
              <Image src={f.image} alt={`${f.nameEn} Glow — ${f.nameAr}`} fill sizes="50vw" className="pk-float object-contain drop-shadow-[0_14px_16px_rgba(42,20,32,0.22)]" />
            </div>
            <h3 className="pk-display mt-2 text-[23px] leading-tight font-extrabold">{f.nameAr}</h3>
            <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: f.accent }} dir="ltr">
              {f.nameEn} Glow
            </p>
            <p className="mt-1 text-[13px]" style={{ color: "var(--pk-ink-soft)" }}>{f.line}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function IngredientsSection() {
  return (
    <section className="px-4 pt-6 pb-2">
      <div className="relative overflow-hidden rounded-[28px] pk-reveal">
        <Image src="/pack/ingredients.webp" alt="فراولة، مانجو، شوكولا وفانيلا طبيعيين" width={1122} height={1402} sizes="100vw" className="w-full h-auto" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(42,20,32,0.92) 0%, rgba(42,20,32,0.35) 45%, rgba(42,20,32,0) 70%)" }} />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <Eyebrow tone="light">من الطبيعة لبشرتك</Eyebrow>
          <h2 className="pk-display mt-2 text-[28px] leading-[1.15] font-extrabold">مكوّنات حقيقية، بلا حتى شي حاجة اصطناعية</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {["فراولة طبيعية", "مانجو طبيعي", "كاكاو أصيل", "فانيلا طبيعية"].map((t) => (
              <span key={t} className="flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-[13px] font-semibold backdrop-blur-sm">
                <Icon.check className="w-4 h-4" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          { t: "بلا عطور اصطناعية", icon: <Icon.leaf className="w-5 h-5" /> },
          { t: "آمن للتذوق", icon: <Icon.heart className="w-5 h-5" /> },
          { t: "كيرطّب البشرة", icon: <Icon.sparkle className="w-5 h-5" /> },
        ].map((b) => (
          <div key={b.t} className="flex flex-col items-center gap-1.5 rounded-2xl bg-white px-2 py-3 text-[12.5px] font-semibold" style={{ border: "1px solid var(--pk-line)" }}>
            <span style={{ color: "var(--pk-teal-deep)" }}>{b.icon}</span>
            {b.t}
          </div>
        ))}
      </div>
    </section>
  );
}

const comparison = [
  {
    t: "النكهات",
    us: "4 نكهات قابلة للتذوق، فيهم الفانيلا",
    them: "غالباً 3 نكهات ولا أقل",
  },
  {
    t: "المكوّنات",
    us: "طبيعية 100%، بلا عطور اصطناعية",
    them: "منكّهات وعطور اصطناعية فبزاف المنتجات",
  },
  {
    t: "الثمن",
    us: `${PACK_PRICE} درهم للأربعة، ثمن واضح`,
    them: "«تخفيضات» على أثمنة منفوخة",
  },
  {
    t: "التوصيل",
    us: "مجاني لجميع المدن فـ 24–48 ساعة",
    them: "مصاريف التوصيل كتبان غير فالآخر",
  },
  {
    t: "الخصوصية",
    us: "كرتونة عادية بلا حتى علامة",
    them: "التغليف السري ماشي ديما مضمون",
  },
];

function OtherBottle({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 72" className={className} aria-hidden>
      <rect x="14" y="2" width="12" height="12" rx="6" fill="#cfc6ca" />
      <rect x="11" y="13" width="18" height="10" rx="2" fill="#bdb3b8" />
      <path d="M8 30c0-4 3-7 7-7h10c4 0 7 3 7 7v36a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V30Z" fill="#ddd5d9" />
      <rect x="10" y="38" width="20" height="20" rx="2" fill="#f4f0f2" />
      <text x="20" y="53" textAnchor="middle" fontSize="14" fontWeight="700" fill="#a99ea4">?</text>
    </svg>
  );
}

function WhyUsSection() {
  return (
    <section className="py-12" style={{ background: "linear-gradient(180deg, var(--pk-cream) 0%, #fff 100%)" }}>
      <SectionTitle
        eyebrow="علاش حنا؟"
        title={<>علاش Chérie Glow…<br />وماشي الآخرين؟</>}
        sub="ماشي كاع الزيوت بحال بحال. شوفي الفرق بعينيك."
      />

      {/* VS header */}
      <div className="relative mt-8 grid grid-cols-2 gap-2.5 px-4 pk-reveal">
        <div className="flex flex-col items-center rounded-[24px] p-4 pb-5 text-center text-white shadow-[0_18px_36px_-20px_rgba(209,51,109,0.8)]" style={{ background: "linear-gradient(160deg, #eb649c 0%, #d1336d 100%)" }}>
          <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-white/95">
            <Image src="/pack/pack-studio.webp" alt="" fill sizes="96px" className="object-cover" />
          </div>
          <p className="pk-display mt-3 text-[20px] font-extrabold leading-none" dir="ltr">Chérie Glow</p>
          <p className="mt-1 text-[12.5px] text-white/80">الباقة الكاملة</p>
        </div>
        <div className="flex flex-col items-center rounded-[24px] p-4 pb-5 text-center" style={{ background: "#f1ecee", color: "#8a7c83" }}>
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white/70">
            <OtherBottle className="h-20 w-auto" />
          </div>
          <p className="pk-display mt-3 text-[20px] font-extrabold leading-none">الآخرين</p>
          <p className="mt-1 text-[12.5px]">منتجات أخرى فالسوق</p>
        </div>
        <span className="pk-display absolute left-1/2 top-[52px] flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 text-[17px] font-extrabold text-white" style={{ background: "var(--pk-ink)", borderColor: "var(--pk-cream)" }}>
          VS
        </span>
      </div>

      {/* Rows */}
      <div className="mt-3 space-y-2.5 px-4">
        {comparison.map((row) => (
          <div key={row.t} className="overflow-hidden rounded-[22px] bg-white pk-reveal" style={{ border: "1px solid var(--pk-line)" }}>
            <p className="px-4 pt-3 text-center text-[12px] font-bold uppercase tracking-wider" style={{ color: "#a8949d" }}>{row.t}</p>
            <div className="grid grid-cols-2 gap-2 p-2.5 pt-2">
              <div className="flex items-start gap-2 rounded-2xl p-3" style={{ background: "rgba(235,100,156,0.1)" }}>
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white" style={{ background: "var(--pk-teal)" }}>
                  <Icon.check className="w-3.5 h-3.5" />
                </span>
                <p className="text-[13.5px] font-semibold leading-5">{row.us}</p>
              </div>
              <div className="flex items-start gap-2 rounded-2xl p-3" style={{ background: "#f6f3f4" }}>
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[15px] font-bold leading-none" style={{ background: "#e4dde0", color: "#8a7c83" }}>
                  ×
                </span>
                <p className="text-[13.5px] leading-5" style={{ color: "#8a7c83" }}>{row.them}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scoreboard */}
      <div className="mx-4 mt-4 rounded-[24px] p-5 text-white pk-reveal" style={{ background: "var(--pk-ink)" }}>
        <p className="text-center text-[13px] font-semibold text-white/70">النتيجة النهائية</p>
        <div className="mt-3 space-y-3">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[14px] font-bold">
              <span dir="ltr">Chérie Glow</span>
              <span className="pk-display text-[18px]">5/5</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-full rounded-full" style={{ background: "linear-gradient(90deg, #d1336d, #eb649c)" }} />
            </div>
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[14px] font-bold text-white/60">
              <span>الآخرين</span>
              <span className="pk-display text-[18px]">؟</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[30%] rounded-full bg-white/30" />
            </div>
          </div>
        </div>
        <p className="pk-display mt-4 text-center text-[19px] font-extrabold leading-snug">
          الفرق كيبان من أول قطرة 💗
        </p>
      </div>
    </section>
  );
}

/* ────────────────────────── reviews (customer chat screenshots) ────────────────────────── */

type ChatMessage = { from: "customer" | "brand"; time: string; text: string; blurred?: boolean };
type ChatDay = { day: string; messages: ChatMessage[] };
/** Customer names are not stored: the header shows a blurred placeholder of similar length. */
type Conversation = { id: string; nameLength: number; days: ChatDay[] };

const c = (time: string, text: string): ChatMessage => ({ from: "customer", time, text });
const b = (time: string, text: string): ChatMessage => ({ from: "brand", time, text });
/** The customer's order details (name, phone, address), drawn fully blurred. Only placeholder text of a similar shape is stored. */
const details = (time: string, lines: [string, string, string]): ChatMessage => ({
  from: "customer",
  time,
  text: lines.join("\n"),
  blurred: true,
});

const conversations: Conversation[] = [
  {
    id: "r1",
    nameLength: 5,
    days: [
      { day: "Lundi", messages: [
        c("10:21", "Salam 3afak bghit nsowlek 3la cherie glow wach mazal disponible?"),
        b("10:24", "Wa 3alaykom salam hbiba oui mazal disponible ❤️"),
        c("10:25", "O fihom 4 parfums kamlin?"),
        b("10:26", "Ah hbiba fih fraise mango chocolat o vanille"),
        c("10:28", "Wakha bghit ncommandi wa7d"),
        b("10:29", "Marhba bik hbiba, sifti lia smiya kamla numéro téléphone o adresse dyalk bach nconfirmi lik commande"),
        details("10:33", ["Mmmmm Mm Mmmmmm", "06XXXXXXXX", "Mmmmmmmmmm mmmmmm"]),
        b("10:35", "Merci hbiba ❤️ confirmit lik commande dyalk, ghadi y3ayto lik bach ywaslok"),
      ] },
      { day: "Mercredi", messages: [
        c("16:42", "Salam rah waslatni commande daba"),
        b("16:44", "Bseha o raha hbiba ❤️"),
      ] },
      { day: "Jeudi", messages: [
        c("11:17", "Wlh 3jbni bzaf hhhhh jrebt fraise lbareh o ri7tha zwina, lyoma vanille ta hya 3jbni. merci lik"),
        b("11:20", "Hhhhh bseha hbiba far7ana belli 3jbok ❤️"),
      ] },
    ],
  },
  {
    id: "r2",
    nameLength: 5,
    days: [
      { day: "Mardi", messages: [
        c("09:14", "Bonjour svp livraison l rabat ch7al katakhod?"),
        b("09:17", "Bonjour hbiba généralement entre 24h et 72h selon la zone"),
        c("09:18", "Ah wakha merci, o le pack fih les 4 parfums?"),
        b("09:19", "Oui hbiba fraise mango chocolat et vanille"),
        c("09:21", "Safi je vais commander un pack"),
        b("09:22", "Avec plaisir ❤️ envoyez moi votre nom complet, numéro de téléphone et adresse svp"),
        details("09:26", ["Mmmmm Mmmmmm", "06XXXXXXXX", "Mmmmm mmmmm"]),
        b("09:29", "Merci hbiba commande confirmée, ghadi y3ayto lik bach ywaslok"),
      ] },
      { day: "Jeudi", messages: [
        c("18:36", "Bonsoir j'ai reçu le colis merci"),
        b("18:38", "Avec plaisir hbiba bseha ❤️"),
      ] },
      { day: "Samedi", messages: [
        c("20:05", "Sincerement j'ai bien aimé le produit, les 4 parfums sont trop bien surtout mango. Je pensais que les flacons seraient plus petits mais finalement c'est bien"),
        b("20:08", "Merciii hbiba pour ton retour 🥰 je suis contente que ça t'ait plu"),
      ] },
    ],
  },
  {
    id: "r3",
    nameLength: 6,
    days: [
      { day: "Mercredi", messages: [
        c("14:08", "Salam kidayrin bghit n3ref wach kayn paiement 3nd livraison?"),
        b("14:10", "Wa 3alaykom salam hbiba ah paiement 3nd livraison"),
        c("14:11", "O taman 279 dh?"),
        b("14:12", "Oui exactement 279dh avec livraison gratuite"),
        c("14:14", "Safi tawakalt 3la lah hhhhh"),
        b("14:15", "Hhhhh marhba bik, sifti lia smiya numéro o adresse dyalk"),
        details("14:19", ["Mmmmmm Mmmmmm", "06XXXXXXXX", "Mmm mmmmmm"]),
        b("14:21", "Merci hbiba confirmit lik commande dyalk ❤️"),
      ] },
      { day: "Vendredi", messages: [
        c("12:53", "Salam waslatni lcommande"),
        b("12:55", "Bseha o raha hbiba"),
      ] },
      { day: "Samedi", messages: [
        c("19:32", "Bghit ngolik merci rah 3jbni lproduit, chocolat howa li 3jbni kter mais ta les autres zwineen. O l'emballage ja mzyan"),
        b("19:35", "Merci hbiba bzaf 3la thi9a dyalk ❤️ far7ana belli 3jbk"),
      ] },
    ],
  },
  {
    id: "r4",
    nameLength: 4,
    days: [
      { day: "Dimanche", messages: [
        c("16:22", "سلام عفاكم واش التغليف كيكون عادي؟"),
        b("16:24", "وعليكم السلام أختي نعم التغليف سري وعادي ❤️"),
        c("16:25", "واخا شكرا وشنو النكهات لي فيهم؟"),
        b("16:27", "فيه فراولة مانجو شوكولا وفانيلا"),
        c("16:29", "صافي بغيت ناخد واحد"),
        b("16:30", "مرحبا بيك أختي، صيفطي ليا الاسم الكامل ورقم الهاتف والعنوان باش نأكد ليك الطلب ديالك"),
        details("16:35", ["مممم مممممم", "06XXXXXXXX", "مممم مممم ممممممم"]),
        b("16:38", "شكرا أختي، أكدت ليك الطلب ديالك ❤️"),
      ] },
      { day: "Mardi", messages: [
        c("14:19", "سلام توصلت بيه دابا"),
        b("14:21", "بالصحة والراحة hbiba"),
      ] },
      { day: "Mercredi", messages: [
        c("18:02", "صراحة شكرا ليك بزاف عجبني المنتوج وخصوصا الفراولة والمانجو، وحتى الثمن مناسب مقارنة مع 4 ديال النكهات"),
        b("18:05", "شكرا أختي على رأيك الزوين ❤️ فرحانة بزاف حيث عجبك"),
      ] },
    ],
  },
];

/** Width the "phone" is drawn at before being scaled down to fit its column. */
const SHOT_WIDTH = 360;
/** Every screenshot is one phone screen (≈20:9): like WhatsApp, the latest messages sit at the bottom and older ones are cut off at the top. */
const SHOT_HEIGHT = 820;

/** Draws children at SHOT_WIDTH px and scales them to the container's width, like an image. */
function ScaledShot({ children }: { children: React.ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ scale: 0.45, height: 0 });

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    const update = () => {
      const scale = outer.clientWidth / SHOT_WIDTH;
      setBox({ scale, height: inner.offsetHeight * scale });
    };
    const ro = new ResizeObserver(update);
    ro.observe(outer);
    ro.observe(inner);
    update();
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outerRef} className="relative w-full overflow-hidden" style={{ height: box.height || undefined }}>
      <div
        ref={innerRef}
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: SHOT_WIDTH, transform: `scale(${box.scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

function StatusBar({ time }: { time: string }) {
  return (
    <div className="flex items-center justify-between px-5 pb-1 pt-2 text-[13px] font-semibold text-white" style={{ background: "#075e54" }}>
      <span>{time}</span>
      <span className="flex items-center gap-1.5" aria-hidden>
        <svg viewBox="0 0 18 12" className="h-3 w-[18px]" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="0.7" /><rect x="5" y="5.5" width="3" height="6.5" rx="0.7" /><rect x="10" y="3" width="3" height="9" rx="0.7" /><rect x="15" y="0" width="3" height="12" rx="0.7" /></svg>
        <svg viewBox="0 0 16 12" className="h-3 w-4" fill="currentColor"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0L8 11.5Zm-4-4L2.6 6a7.7 7.7 0 0 1 10.8 0L12 7.5a5.7 5.7 0 0 0-8 0ZM.5 3.9-.9 2.5a12 12 0 0 1 17.8 0l-1.4 1.4a10 10 0 0 0-15 0Z" /></svg>
        <svg viewBox="0 0 26 12" className="h-3 w-[26px]" fill="none" stroke="currentColor" strokeWidth="1.2"><rect x="0.6" y="0.6" width="22" height="10.8" rx="2.6" /><rect x="2.4" y="2.4" width="15" height="7.2" rx="1.2" fill="currentColor" stroke="none" /><path d="M24.6 4v4" strokeLinecap="round" strokeWidth="1.6" /></svg>
      </span>
    </div>
  );
}

function ChatScreenshot({ conv }: { conv: Conversation }) {
  const lastTime = conv.days.at(-1)?.messages.at(-1)?.time ?? "12:00";
  return (
    <div dir="ltr" className="flex select-none flex-col overflow-hidden" style={{ height: SHOT_HEIGHT, fontFamily: "-apple-system, 'Segoe UI', Roboto, var(--font-ibm-plex), sans-serif", background: "#efeae2" }}>
      <StatusBar time={lastTime} />

      {/* Chat header */}
      <div className="flex items-center gap-2.5 px-2 pb-2.5 pt-1.5 text-white" style={{ background: "#075e54" }}>
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full" style={{ background: "#dfe5e7" }} aria-hidden>
          <svg viewBox="0 0 40 40" className="h-10 w-10"><circle cx="20" cy="15" r="7.5" fill="#fff" /><path d="M5 36c2-8 8.5-12 15-12s13 4 15 12" fill="#fff" /></svg>
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-[16.5px] font-semibold" style={{ filter: "blur(5px)" }} aria-hidden>
            {"Mmmmmmmmmm".slice(0, conv.nameLength)}
          </p>
        </div>
        <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0" fill="currentColor" aria-hidden><path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4Z" /></svg>
        <svg viewBox="0 0 24 24" className="mx-2 h-5 w-5 shrink-0" fill="currentColor" aria-hidden><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" /></svg>
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden><circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /></svg>
      </div>

      {/* Messages */}
      <div
        className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden px-2.5 py-3"
        style={{
          backgroundColor: "#efeae2",
          backgroundImage:
            "radial-gradient(circle at 25% 20%, rgba(0,0,0,0.035) 0 1.5px, transparent 2px), radial-gradient(circle at 75% 70%, rgba(0,0,0,0.03) 0 1.5px, transparent 2px)",
          backgroundSize: "22px 22px, 30px 30px",
        }}
      >
        <div className="space-y-1">
        {conv.days.map((d) => (
          <div key={d.day} className="space-y-1">
            <div className="flex justify-center py-1.5">
              <span className="rounded-lg px-2.5 py-1 text-[12px] font-medium uppercase shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]" style={{ background: "#ffffff", color: "#54656f" }}>
                {d.day}
              </span>
            </div>
            {d.messages.map((m, i) => {
              const brand = m.from === "brand";
              const prevSame = i > 0 && d.messages[i - 1].from === m.from;
              return (
                <div key={i} className={`flex ${brand ? "justify-end" : "justify-start"} ${prevSame ? "" : "pt-1"}`}>
                  <div
                    className={`relative max-w-[80%] rounded-[8px] px-2 pb-1 pt-1.5 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)] ${prevSame ? "" : brand ? "rounded-tr-none" : "rounded-tl-none"}`}
                    style={{ background: brand ? "#d9fdd3" : "#ffffff" }}
                  >
                    {!prevSame && (
                      <span
                        className={`absolute top-0 h-0 w-0 ${brand ? "-right-[7px]" : "-left-[7px]"}`}
                        style={{
                          borderTop: `8px solid ${brand ? "#d9fdd3" : "#ffffff"}`,
                          [brand ? "borderRight" : "borderLeft"]: "8px solid transparent",
                        }}
                        aria-hidden
                      />
                    )}
                    {/* Time + ticks float at the end of the last line (WhatsApp-style) and wrap below when there's no room, so they never cover the text. */}
                    <p dir="auto" className="flow-root text-start text-[14.2px] leading-[19px]" style={{ color: "#111b21", overflowWrap: "anywhere" }}>
                      {m.blurred ? (
                        <span className="whitespace-pre-line" style={{ filter: "blur(4.5px)" }} aria-hidden>
                          {m.text}
                        </span>
                      ) : (
                        m.text
                      )}
                      <span
                        dir="ltr"
                        className="float-right -mb-[5px] ml-2 mt-[5px] flex items-center gap-0.5 whitespace-nowrap text-[11px] leading-[15px]"
                        style={{ color: "#667781" }}
                      >
                        {m.time}
                        {brand && (
                          <svg viewBox="0 0 16 11" className="h-[11px] w-4" fill="none" stroke="#53bdeb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="M1 6l3 3 6-7.5" />
                            <path d="M6.5 8.6 7 9l6-7.5" />
                          </svg>
                        )}
                      </span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
        </div>
      </div>

      {/* Input bar */}
      <div className="flex items-center gap-1.5 px-1.5 pb-2.5 pt-1" style={{ background: "#efeae2" }} aria-hidden>
        <div className="flex flex-1 items-center gap-2.5 rounded-full bg-white px-3 py-2.5 text-[#8696a0]">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M8.5 14.5s1.3 1.8 3.5 1.8 3.5-1.8 3.5-1.8M9 9.5h.01M15 9.5h.01" strokeLinecap="round" /></svg>
          <span className="flex-1 text-[15px]">Message</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5 -rotate-45" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15.5 7" /></svg>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-full text-white" style={{ background: "#00a884" }}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg>
        </span>
      </div>
    </div>
  );
}

function ReviewsSection() {
  return (
    <section className="pt-6 pb-2">
      <SectionTitle eyebrow="آراء الزبونات" title="شنو قالو علينا؟" sub="رسائل من الزبونات ديالنا على الواتساب." />

      <div className="mt-6 grid grid-cols-2 items-start gap-2.5 px-4">
        {conversations.map((conv) => (
          <div
            key={conv.id}
            className="overflow-hidden rounded-[14px] shadow-[0_10px_24px_-14px_rgba(42,20,32,0.55)] pk-reveal"
            style={{ border: "1px solid rgba(42,20,32,0.12)" }}
          >
            <ScaledShot>
              <ChatScreenshot conv={conv} />
            </ScaledShot>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowToSection() {
  const steps = [
    { n: "1", t: "ختاري النكهة", d: "حسب المزاج ديالك: حلوة، دافية، غنية ولا ناعمة.", img: "/pack/pack-hands-bed.webp", pos: "50% 45%" },
    { n: "2", t: "شي قطرات قليلة", d: "على العنق، المعصم ولا أي نقطة دفء فالجسم.", img: "/pack/howto-dropper.webp", pos: "50% 50%" },
    { n: "3", t: "عيشو اللحظة", d: "خلّي الريحة والمذاق يقرّبو بيناتكم.", img: "/pack/life-dinner.webp", pos: "50% 40%" },
  ];
  return (
    <section className="py-12" style={{ background: "#fff" }}>
      <SectionTitle eyebrow="طريقة الاستعمال" title="ساهلة، فـ 3 خطوات" tone="teal" />
      <ol className="mt-8 space-y-4 px-4">
        {steps.map((s) => (
          <li key={s.n} className="flex items-center gap-4 rounded-[24px] p-3 pk-reveal" style={{ background: "var(--pk-cream)" }}>
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[18px]">
              <Image src={s.img} alt={s.t} fill sizes="112px" className="object-cover" style={{ objectPosition: s.pos }} />
              <span className="pk-display absolute top-1.5 right-1.5 flex h-8 w-8 items-center justify-center rounded-full text-[17px] font-extrabold text-white" style={{ background: "var(--pk-pink-deep)" }}>
                {s.n}
              </span>
            </div>
            <div className="pl-1">
              <h3 className="pk-display text-[21px] font-extrabold leading-tight">{s.t}</h3>
              <p className="mt-1 text-[14px] leading-6" style={{ color: "var(--pk-ink-soft)" }}>{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function GiftSection() {
  return (
    <section className="px-4 pt-6 pb-2">
      <div className="overflow-hidden rounded-[28px]" style={{ background: "var(--pk-ink)" }}>
        <div className="relative" style={{ aspectRatio: "4 / 3.6" }}>
          <Image src="/pack/life-gift.webp" alt="زوج كيهدي لمراتو هدية" width={1122} height={1402} sizes="100vw" className="h-full w-full object-cover" style={{ objectPosition: "50% 35%" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, var(--pk-ink) 0%, rgba(42,20,32,0) 45%)" }} />
        </div>
        <div className="-mt-6 relative p-5 pt-0 text-white">
          <Eyebrow tone="light">هدية مثالية</Eyebrow>
          <h2 className="pk-display mt-2 text-[28px] leading-[1.15] font-extrabold">أحلى هدية… حتى بلا مناسبة</h2>
          <p className="mt-2 text-[15px] leading-7 text-white/80">
            عيد الزواج، عيد الحب، ولا غير باش تقولي «كنفكّر فيك». الباقة الكاملة هي الطريقة الأسهل باش تفاجئي الشريك ديالك.
          </p>
          <div className="mt-5 flex items-center justify-between gap-1 rounded-2xl bg-white/10 p-3">
            {flavors.map((f) => (
              <div key={f.id} className="flex flex-1 flex-col items-center">
                <div className="relative h-20 w-full">
                  <Image src={f.image} alt="" fill sizes="80px" className="object-contain" />
                </div>
                <span className="mt-1 text-[12px] font-semibold text-white/85">{f.nameAr}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  const items = [
    { icon: <Icon.lock className="w-6 h-6" />, t: "تغليف سري", d: "كرتونة عادية بلا حتى علامة كتبيّن المحتوى." },
    { icon: <Icon.cash className="w-6 h-6" />, t: "الدفع عند الاستلام", d: "ما كتخلصي حتى يوصلك الطلب لباب الدار." },
    { icon: <Icon.truck className="w-6 h-6" />, t: "توصيل مجاني فـ 24–48 ساعة", d: "لجميع مدن المغرب، بلا مصاريف زايدة." },
    { icon: <Icon.phone className="w-6 h-6" />, t: "تأكيد بالتيليفون", d: "فريقنا كيتاصل بيك باش يأكد الطلب قبل الإرسال." },
  ];
  return (
    <section className="pt-6 pb-10">
      <SectionTitle eyebrow="طلبي وانتي مرتاحة" title="الخصوصية ديالك أولاً" tone="teal" />
      <div className="mt-7 grid grid-cols-2 gap-2.5 px-4">
        {items.map((it) => (
          <div key={it.t} className="rounded-[22px] bg-white p-4 pk-reveal" style={{ border: "1px solid var(--pk-line)" }}>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl" style={{ background: "rgba(82,185,164,0.15)", color: "var(--pk-teal-deep)" }}>
              {it.icon}
            </span>
            <p className="mt-3 font-bold text-[15px] leading-snug">{it.t}</p>
            <p className="mt-1 text-[13px] leading-5" style={{ color: "var(--pk-ink-soft)" }}>{it.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="pt-6 pb-2">
      <SectionTitle eyebrow="عندك سؤال؟" title="الأسئلة اللي كتتعاود" />
      <div className="mt-7 space-y-2.5 px-4">
        {faqs.map((f, i) => (
          <details key={f.q} className="pk-faq rounded-[20px] bg-white" style={{ border: "1px solid var(--pk-line)" }} open={i === 0}>
            <summary className="flex items-center justify-between gap-3 p-4 font-bold text-[15px]">
              {f.q}
              <span className="pk-faq-icon flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[18px] transition-transform" style={{ background: "rgba(235,100,156,0.12)", color: "var(--pk-pink-deep)" }}>
                +
              </span>
            </summary>
            <p className="px-4 pb-4 text-[14px] leading-7" style={{ color: "var(--pk-ink-soft)" }}>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-4 pt-6 pb-10">
      <div className="overflow-hidden rounded-[30px]" style={{ background: "#2b0710" }}>
        <div className="relative">
          <Image src="/pack/pack-splash.webp" alt="النكهات الأربعة ديال Chérie Glow" width={1122} height={1402} sizes="100vw" className="w-full h-auto" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(43,7,16,0.92) 0%, rgba(43,7,16,0.25) 30%, rgba(43,7,16,0) 50%, rgba(43,7,16,0) 85%, #2b0710 100%)" }} />
          <div className="absolute inset-x-0 top-0 p-6 text-center text-white">
            <h2 className="pk-display text-[30px] leading-[1.15] font-extrabold">باقي ما جرّبتيهاش؟</h2>
            <p className="mt-1 text-[15px] text-white/85">4 نكهات، توصيل مجاني والدفع عند الاستلام</p>
          </div>
        </div>
        <div className="px-5 pb-6 pt-1">
          <PriceTag light />
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button type="button" onClick={scrollToOrder} className="pk-btn !min-h-[52px] !px-3 !text-[15px]">
              <Icon.cart className="w-5 h-5" />
              اطلبي دابا
            </button>
            <WhatsAppButton text={WA_ORDER_TEXT} label="واتساب" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-5 pb-28 pt-4 text-center text-[12.5px]" style={{ color: "var(--pk-ink-soft)" }}>
      <Image src="/cherie-glow-logo.png" alt="Chérie Glow" width={1272} height={715} className="mx-auto h-10 w-auto opacity-90" />
      <p className="mt-3">صُنع بحب، من أجل الحب 💗</p>
      <p className="mt-1" dir="ltr">© {new Date().getFullYear()} Chérie Glow</p>
    </footer>
  );
}

function StickyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const forms = Array.from(document.querySelectorAll<HTMLElement>("[data-order-form]"));
    const visible = new Set<Element>();
    let pastTopForm = false;
    const update = () => setShow(pastTopForm && visible.size === 0);

    const onScroll = () => {
      const top = forms[0];
      pastTopForm = top ? top.getBoundingClientRect().bottom < 0 : window.scrollY > 700;
      update();
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        update();
      },
      { threshold: 0.05 },
    );
    forms.forEach((f) => io.observe(f));
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className="pk-sticky fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-3"
      data-show={show}
      style={{ background: "linear-gradient(0deg, rgba(254,244,236,1) 60%, rgba(254,244,236,0))" }}
    >
      <div className="mx-auto flex max-w-[520px] items-center gap-2 rounded-full bg-white p-1.5 pr-4 shadow-[0_12px_30px_-12px_rgba(42,20,32,0.4)]" style={{ border: "1px solid var(--pk-line)" }}>
        <div className="leading-tight">
          <p className="pk-display text-[20px] font-extrabold">{PACK_PRICE} درهم</p>
          <p className="text-[11.5px] line-through" style={{ color: "#9b8790" }}>{ORIGINAL_PRICE} درهم</p>
        </div>
        <button type="button" onClick={scrollToOrder} className="pk-btn !min-h-[48px] !w-auto flex-1 !text-[15px]">
          اطلبي دابا
        </button>
        <a
          href={waLink(WA_ORDER_TEXT)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="طلبي فالواتساب"
          onClick={() => fbqTrack("Contact", { content_name: "Pack Complet" })}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white"
          style={{ background: "#1fa855" }}
        >
          <Icon.whatsapp className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}

/* ────────────────────────── page ────────────────────────── */

export default function PackPage() {
  useEffect(() => {
    fbqTrack("ViewContent", { content_name: "Pack Complet", content_type: "product", currency: "MAD", value: PACK_PRICE });
  }, []);

  return (
    <main className="mx-auto max-w-[520px]" style={{ background: "var(--pk-cream)" }}>
      <AnnouncementBar />
      <Header />
      <Hero />
      <ReviewsSection />
      <CtaCard title="دورك باش تجرّبي 💗" sub="توصيل مجاني لجميع المدن والدفع عند الاستلام." tone="cream" />
      <LoveSection />
      <CtaCard title="فاجئي الشريك ديالك" sub="لحظة خاصة بيناتكم، كتبدا بطلب واحد." tone="cream" />
      <FlavorsSection />
      <CtaCard title="علاش تختاري وحدة؟" sub="خدي الأربعة بثمن أقل من شراهم بوحدهم." tone="pink" />
      <IngredientsSection />
      <CtaCard title="طبيعي 100% وقابل للتذوق" sub="بلا عطور اصطناعية — جرّبي وحكمي." tone="teal" />
      <WhyUsSection />
      <CtaCard title="الفرق باين… جرّبي بنفسك" sub="4 نكهات بـ 279 درهم، والدفع عند الاستلام." tone="pink" />
      <HowToSection />
      <CtaCard title="ساهلة… وجاهزة توصلك" sub="توصيل مجاني فـ 24–48 ساعة." tone="cream" />
      <GiftSection />
      <CtaCard title="أحلى هدية بـ 279 درهم" sub="مغلّفة بسرية تامة وكتخلصي عند الاستلام." tone="dark" />
      <TrustSection />
      <CtaCard title="طلبي دابا وخلّصي ملي يوصلك" sub="بلا خلاص مسبق، وفريقنا كيتاصل بيك باش يأكد." tone="teal" />
      <FaqSection />
      <FinalCta />
      <Footer />
      <StickyBar />
    </main>
  );
}
