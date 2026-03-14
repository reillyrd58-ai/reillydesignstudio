import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
      },
      async authorize(credentials) {
        // Accept any email for now - for testing only
        if (credentials?.email) {
          return {
            id: "1",
            email: credentials.email,
            name: credentials.email,
          };
        }
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "test-secret-key",
  pages: {
    signIn: "/auth/signin",
  },
});

export { handler as GET, handler as POST };
