import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["nodemailer"],
  env: {
    NEXTAUTH_URL: process.env.NEXTAUTH_URL || "https://reillydesignstudio.com",
  },
  // Vercel build settings fixed - March 20, 11:54 AM EDT
  // Output directory: .next
};

export default nextConfig;
