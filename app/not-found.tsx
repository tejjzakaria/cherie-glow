import Image from "next/image";
import Link from "next/link";

const WA_NUMBER = "212764724608";
const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("السلام، بغيت نطلب الباقة الكاملة ديال Chérie Glow")}`;

export default function NotFound() {
  return (
    <div className="pk-root">
      <main className="mx-auto flex min-h-screen max-w-[520px] flex-col items-center px-5 pb-10 pt-6 text-center">
        <Link href="/" aria-label="Chérie Glow — الصفحة الرئيسية">
          <Image src="/cherie-glow-logo.png" alt="Chérie Glow" width={1272} height={715} loading="eager" sizes="90px" className="h-12 w-auto" />
        </Link>

        <div className="relative mt-10 flex items-center justify-center" dir="ltr" aria-hidden>
          <div
            className="absolute h-56 w-56 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(235,100,156,0.28) 0%, rgba(235,100,156,0) 70%)" }}
          />
          <span className="pk-display relative text-[120px] font-extrabold leading-none" style={{ color: "var(--pk-ink)" }}>4</span>
          <div className="pk-float relative mx-1 h-[150px] w-[96px]">
            <Image src="/pack/cut-strawberry.webp" alt="" fill sizes="96px" loading="eager" className="object-contain drop-shadow-[0_14px_16px_rgba(42,20,32,0.25)]" />
          </div>
          <span className="pk-display relative text-[120px] font-extrabold leading-none" style={{ color: "var(--pk-ink)" }}>4</span>
        </div>

        <h1 className="pk-display mt-6 text-[30px] font-extrabold leading-[1.15]">
          أوبس… هاد الصفحة <span style={{ color: "var(--pk-pink-deep)" }}>ما كايناش</span>
        </h1>
        <p className="mt-3 text-[15px] leading-7" style={{ color: "var(--pk-ink-soft)" }}>
          يمكن الرابط غالط ولا الصفحة تحيّدات. ولكن ما تخافيش — الباقة ديالنا باقا كتسناك 💗
        </p>

        <div className="mt-7 w-full rounded-[26px] bg-white p-4" style={{ border: "1px solid var(--pk-line)" }}>
          <div className="flex items-center gap-3 text-right">
            <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-2xl" style={{ background: "var(--pk-blush)" }}>
              <Image src="/pack/pack-studio.webp" alt="" fill sizes="72px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="pk-display text-[19px] font-extrabold leading-tight">الباقة الكاملة — 4 نكهات</p>
              <p className="mt-1 flex items-baseline gap-2">
                <span className="pk-display text-[22px] font-extrabold">279 درهم</span>
                <span className="text-[14px] line-through" style={{ color: "#9b8790" }}>499 درهم</span>
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-2.5">
            <Link href="/" className="pk-btn">
              رجعي للصفحة الرئيسية
              <span aria-hidden>←</span>
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full text-[16px] font-bold text-white"
              style={{ background: "#1fa855", boxShadow: "0 10px 22px -12px rgba(31,168,85,0.8)" }}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.59-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35Z" />
                <path d="M12 0C5.37 0 0 5.37 0 12c0 2.13.55 4.13 1.52 5.87L0 24l6.34-1.5A11.94 11.94 0 0 0 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0Zm0 22c-1.84 0-3.6-.5-5.11-1.36l-.36-.22-3.76.9.92-3.66-.23-.38A9.95 9.95 0 0 1 2 12C2 6.49 6.49 2 12 2s10 4.49 10 10-4.49 10-10 10Z" />
              </svg>
              طلبي فالواتساب
            </a>
          </div>
        </div>

        <p className="mt-auto pt-8 text-[12.5px]" style={{ color: "var(--pk-ink-soft)" }}>
          توصيل مجاني · الدفع عند الاستلام · تغليف سري
        </p>
      </main>
    </div>
  );
}
