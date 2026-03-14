import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

console.log("[NextAuth Init] Starting NextAuth configuration...");
console.log("[NextAuth Init] NEXTAUTH_SECRET:", process.env.NEXTAUTH_SECRET ? "SET" : "NOT SET");
console.log("[NextAuth Init] NEXTAUTH_URL:", process.env.NEXTAUTH_URL);
console.log("[NextAuth Init] GOOGLE_CLIENT_ID:", process.env.GOOGLE_CLIENT_ID ? "SET" : "NOT SET");
console.log("[NextAuth Init] GOOGLE_CLIENT_SECRET:", process.env.GOOGLE_CLIENT_SECRET ? "SET" : "NOT SET");

const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
};

console.log("[NextAuth Init] Configuration created, initializing handler...");

const handler = NextAuth(authOptions);

console.log("[NextAuth Init] Handler initialized successfully");

export { handler as GET, handler as POST };
