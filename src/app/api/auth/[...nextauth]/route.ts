import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "missing",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "missing",
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET || "default-secret-key",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
