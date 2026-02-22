import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "your-google-client-id",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "your-google-client-secret",
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      // Sync user with backend API
      try {
        const response = await fetch(`${API_URL}/api/auth/user`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: user.email,
            name: user.name,
            image: user.image,
            provider: account?.provider || "google",
          }),
        });

        if (!response.ok) {
          console.error("Failed to sync user with backend");
          return true; // Still allow sign in even if backend sync fails
        }

        const userData = await response.json();
        // Store backend user ID in the token
        (user as { backendId?: string }).backendId = userData.id;
        
        return true;
      } catch (error) {
        console.error("Error syncing user with backend:", error);
        return true; // Allow sign in even if backend is down
      }
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id: string }).id = token.sub as string;
        (session.user as { backendId?: string }).backendId = token.backendId as string;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.backendId = (user as { backendId?: string }).backendId;
      }
      return token;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
