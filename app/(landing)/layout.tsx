import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Chérie Glow — الباقة الكاملة | 4 نكهات بـ 279 درهم",
  description:
    "زيوت جسم طبيعية 100% وقابلة للتذوق: فراولة، مانجو، شوكولا وفانيلا. توصيل مجاني لجميع مدن المغرب والدفع عند الاستلام.",
};

export const viewport: Viewport = {
  themeColor: "#FEF4EC",
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return <div className="pk-root">{children}</div>;
}
