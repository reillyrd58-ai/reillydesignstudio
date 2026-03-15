"use client";

import { useUser } from "@auth0/nextjs-auth0/client";

export default function SessionProvider({ children }: { children: React.ReactNode }) {
  // Auth0 hook automatically provides user context to entire app
  // Children will have access to useUser() hook for auth state
  return <>{children}</>;
}
