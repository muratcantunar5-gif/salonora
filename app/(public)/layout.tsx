"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useAuth } from "@/lib/auth-context";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  return (
    <>
      <Header user={user} />
      <main className="pt-16">{children}</main>
      <Footer />
    </>
  );
}
