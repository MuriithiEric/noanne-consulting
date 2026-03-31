import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Noanne Consulting",
  description:
    "Get in touch with Noanne Consulting to discuss AI training, digital transformation, speaking engagements, or custom programs.",
  openGraph: {
    title: "Contact | Noanne Consulting",
    description:
      "Get in touch with Noanne Consulting to discuss AI training, digital transformation, speaking engagements, or custom programs.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
