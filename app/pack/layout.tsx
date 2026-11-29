import type { Metadata, Viewport } from "next";
import { Baloo_Bhaijaan_2 } from "next/font/google";
import "./pack.css";

const baloo = Baloo_Bhaijaan_2({
  variable: "--font-display",
  subsets: ["arabic", "latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "الباقة الكاملة — Chérie Glow | 4 نكهات بـ 279 درهم",
  description:
    "زيوت جسم طبيعية 100% وقابلة للتذوق: فراولة، مانجو، شوكولا وفانيلا. توصيل مجاني لجميع مدن المغرب والدفع عند الاستلام.",
};

export const viewport: Viewport = {
  themeColor: "#FEF4EC",
};

export default function PackLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${baloo.variable} pk-root`}>{children}</div>;
}
