"use client";

import Link from "next/link";
import { useUser } from "@auth0/nextjs-auth0/client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const ADMIN_EMAILS = [
  "rdreilly2010@gmail.com",
  "robert.reilly@reillydesignstudio.com",
];

const adminLinks = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/invoices", label: "Invoices" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/quotes", label: "Quotes" },
  { href: "/admin/blog", label: "Blog" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, error } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push(`/api/auth/login?returnTo=${encodeURIComponent("/admin")}`);
    } else if (!isLoading && user?.email && !ADMIN_EMAILS.includes(user.email)) {
      router.push("/");
    }
  }, [isLoading, user, router]);

  if (isLoading) {
    return <div className="flex min-h-screen items-center justify-center text-zinc-500">Loading...</div>;
  }

  if (error || !user?.email || !ADMIN_EMAILS.includes(user.email)) {
    return null;
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 bg-zinc-900 border-r border-zinc-800 pt-8 px-4 flex flex-col">
        <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider px-3 mb-4">Admin</p>
        <nav className="space-y-1 flex-1">
          {adminLinks.map((link) => (
            <Link key={link.href} href={link.href} className="block px-3 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 text-sm transition-colors">{link.label}</Link>
          ))}
        </nav>
        <div className="border-t border-zinc-800 pt-4 pb-4">
          <p className="text-xs text-zinc-500 px-3 truncate">{user.email}</p>
          <a href="/api/auth/logout?returnTo=/" className="mt-2 block w-full px-3 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 text-sm text-center transition-colors">
            Sign Out
          </a>
        </div>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
