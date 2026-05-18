import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import "./premium.css";

export const metadata: Metadata = {
  title: "Premium",
  description: `Esperienza premium — ${siteConfig.name}`,
};

export default function PremiumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
