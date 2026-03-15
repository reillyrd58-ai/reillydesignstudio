"use client";

import Link from "next/link";
import { useUser, UserButton } from "@clerk/nextjs";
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
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return;

    if (!user) {
      // User not authenticated, redirect to sign-in
      router.push("/sign-in");
    } else if (user.primaryEmailAddress?.emailAddress && !ADMIN_EMAILS.includes(user.primaryEmailAddress.emailAddress)) {
      // User authenticated but not an admin
      router.push("/");
    }
  }, [isLoaded, user, router]);

  if (!isLoaded) {
    return <div className="flex min-h-screen items-center justify-center text-zinc-500">Loading...</div>;
  }

  if (!user?.primaryEmailAddress?.emailAddress || !ADMIN_EMAILS.includes(user.primaryEmailAddress.emailAddress)) {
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
        <div className="border-t border-zinc-800 pt-4 pb-4 space-y-3">
          <p className="text-xs text-zinc-500 px-3 truncate">{user.primaryEmailAddress?.emailAddress}</p>
          <UserButton
            appearance={{
              elements: {
                rootBox: "w-full",
                userButtonBox: "w-full justify-center",
              },
            }}
          />
        </div>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
