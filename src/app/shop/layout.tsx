import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop | Noanne Consulting",
  description:
    "Shop AI workbooks, digital toolkits, and Noanne Consulting merchandise.",
  openGraph: {
    title: "Shop | Noanne Consulting",
    description:
      "Shop AI workbooks, digital toolkits, and Noanne Consulting merchandise.",
  },
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
