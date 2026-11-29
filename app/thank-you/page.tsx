import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ThankYouClient from "./ThankYouClient";

export const metadata: Metadata = {
  title: "شكراً — Chérie Glow",
  robots: { index: false, follow: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** Only reachable right after an order: the form redirects here with name + total. */
export default async function ThankYouPage({ searchParams }: { searchParams: SearchParams }) {
  const { name, total } = await searchParams;
  if (typeof name !== "string" || !name.trim() || typeof total !== "string" || !total.trim()) {
    notFound();
  }
  return <ThankYouClient />;
}
